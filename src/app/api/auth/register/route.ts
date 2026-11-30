import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { hashPassword, signToken } from "@/lib/auth";
import { registerSchema } from "@/lib/validations";
import { getAvatarUrl as avatarUrl } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.errors[0].message },
        { status: 400 },
      );
    }

    const { name, email, password } = parsed.data;
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail.endsWith("@gmail.com")) {
      return NextResponse.json(
        { success: false, message: "Only Gmail addresses are allowed" },
        { status: 400 },
      );
    }

    // Check for existing user
    const existing = await User.findOne({ email: normalizedEmail }).lean();
    if (existing) {
      return NextResponse.json(
        { success: false, message: "Email already in use" },
        { status: 409 },
      );
    }

    const hashedPassword = await hashPassword(password);
    const avatar = avatarUrl(name);

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role: "student",
      avatar,
      coins: 0,
    });

    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.json(
      {
        success: true,
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            plan: user.plan || "free",
            learningFocus: user.learningFocus || "none",
            avatar: user.avatar,
            coins: user.coins,
            ownedAvatars: user.ownedAvatars,
            seasonalClaims: user.seasonalClaims,
            xp: user.xp,
            level: user.level,
            streak: user.streak,
            completed_tests: user.completed_tests,
          },
        },
      },
      { status: 201 },
    );

    // Set httpOnly cookie on the response
    response.cookies.set("kumi_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("[Register]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
