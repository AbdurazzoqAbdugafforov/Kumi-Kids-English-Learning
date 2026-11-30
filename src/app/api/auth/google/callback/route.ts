export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import { signToken, hashPassword, attachAuthCookie } from "@/backend/auth/jwt";
import { avatarUrl } from "@/shared/constants/avatar";
import { computeUpdatedStreak } from "@/backend/auth";
import { OAUTH_STATE_COOKIE, isAllowedEmail } from "@/shared/constants/auth";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const storedState = req.cookies.get(OAUTH_STATE_COOKIE)?.value;
  const baseUrl = req.nextUrl.origin;

  if (!code) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=GoogleAuthFailed_NoCode`,
    );
  }

  if (!state || !storedState || state !== storedState) {
    return NextResponse.redirect(
      `${baseUrl}/login?error=GoogleAuthFailed_InvalidState`,
    );
  }

  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const redirectUri = `${baseUrl}/api/auth/google/callback`;

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId || "",
        client_secret: clientSecret || "",
        code,
        grant_type: "authorization_code",
        redirect_uri: redirectUri,
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) {
      console.error("[Google Auth Error] No access token:", tokenData);
      throw new Error("No access token received from Google");
    }

    const profileRes = await fetch(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      { headers: { Authorization: `Bearer ${tokenData.access_token}` } },
    );
    const profileData = await profileRes.json();

    if (!profileData.email) {
      throw new Error("No email returned from Google");
    }

    const normalizedEmail = String(profileData.email).trim().toLowerCase();
    if (!isAllowedEmail(normalizedEmail)) {
      return NextResponse.redirect(`${baseUrl}/login?error=Only_Gmail_Allowed`);
    }

    await connectDB();

    let user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      const dummyPassword =
        Math.random().toString(36).slice(-8) +
        Math.random().toString(36).slice(-8);
      const hashedPassword = await hashPassword(dummyPassword);
      const rawName = String(profileData.name || "Student").trim();
      const safeName = rawName.length >= 2 ? rawName.slice(0, 50) : "Student";

      user = await User.create({
        name: safeName,
        email: normalizedEmail,
        password: hashedPassword,
        role: "student",
        avatar: avatarUrl("Penguin"),
        coins: 0,
      });
    }

    user.streak = computeUpdatedStreak(user.streak, user.lastActiveDate);
    user.lastActiveDate = new Date();
    await user.save();

    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.redirect(`${baseUrl}/dashboard`);
    attachAuthCookie(response, token);
    response.cookies.set(OAUTH_STATE_COOKIE, "", { maxAge: 0, path: "/" });
    return response;
  } catch (error) {
    console.error("[Google Auth Callback Error]", error);
    return NextResponse.redirect(
      `${baseUrl}/login?error=Google_Auth_Server_Error`,
    );
  }
}
