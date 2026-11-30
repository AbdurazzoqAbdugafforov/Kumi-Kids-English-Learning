import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { signToken, hashPassword } from "@/lib/auth";
import { getAvatarUrl as avatarUrl } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const storedState = req.cookies.get("kumi_oauth_state")?.value;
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

    // 1. Convert code array string to access token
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
      throw new Error(
        "No access token received from Google. Check your client_secret and redirect_uri.",
      );
    }

    // 2. Lookup profile data
    const profileRes = await fetch(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      },
    );
    const profileData = await profileRes.json();

    if (!profileData.email) {
      throw new Error("No email returned from Google");
    }

    const normalizedEmail = profileData.email.trim().toLowerCase();

    if (!normalizedEmail.endsWith("@gmail.com")) {
      return NextResponse.redirect(`${baseUrl}/login?error=Only_Gmail_Allowed`);
    }

    await connectDB();

    // 3. User checking & creation
    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      // Create user if not exists
      const dummyPassword =
        Math.random().toString(36).slice(-8) +
        Math.random().toString(36).slice(-8);
      const hashedPassword = await hashPassword(dummyPassword);
      const rawName = String(profileData.name || "Student").trim();
      const safeName =
        rawName.length >= 2 ? rawName.slice(0, 50) : "Student";

      user = await User.create({
        name: safeName,
        email: normalizedEmail,
        password: hashedPassword,
        role: "student",
        avatar: avatarUrl("Penguin"),
        coins: 0,
      });
    }

    // 4. Update Streak logic (Optional but required for daily update when Google loggin in)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastActive = user.lastActiveDate
      ? new Date(user.lastActiveDate)
      : null;
    if (lastActive) {
      lastActive.setHours(0, 0, 0, 0);
      const diffDays = Math.round(
        (today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24),
      );
      if (diffDays === 1) {
        user.streak += 1;
      } else if (diffDays > 1) {
        user.streak = 1;
      }
    } else {
      user.streak = 1;
    }
    user.lastActiveDate = new Date();
    await user.save();

    // 5. Generate Cookie exactly matching `src/lib/auth.ts`
    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.redirect(`${baseUrl}/dashboard`);

    // Cookie is required!
    response.cookies.set("kumi_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
      path: "/",
    });

    response.cookies.set("kumi_oauth_state", "", { maxAge: 0, path: "/" });

    return response;
  } catch (error) {
    console.error("[Google Auth Callback Error]", error);
    return NextResponse.redirect(
      `${baseUrl}/login?error=Google_Auth_Server_Error`,
    );
  }
}
