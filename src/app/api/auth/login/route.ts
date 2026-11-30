import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { comparePassword, signToken } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.errors[0].message },
        { status: 400 },
      );
    }

    const { email, password } = parsed.data;

    // Explicitly select password field (it has select: false)
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 },
      );
    }

    const valid = await comparePassword(password, user.password);
    if (!valid) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 },
      );
    }

    // Update streak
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
      { status: 200 },
    );

    response.cookies.set("kumi_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error: unknown) {
    console.error("[Login]", error);
    const err = error as { name?: string; message?: string };
    if (err?.message?.includes("MONGODB_URI")) {
      return NextResponse.json(
        { success: false, message: "Server database configuration is missing (MONGODB_URI)" },
        { status: 500 },
      );
    }
    if (err?.message?.includes("JWT_SECRET")) {
      return NextResponse.json(
        { success: false, message: "Server auth configuration is missing (JWT_SECRET)" },
        { status: 500 },
      );
    }
    if (
      err?.name === "MongooseServerSelectionError" ||
      err?.name === "MongoNetworkError" ||
      err?.name === "MongoServerError"
    ) {
      return NextResponse.json(
        { success: false, message: "Database connection failed. Check MONGODB_URI and MongoDB Atlas Network Access." },
        { status: 500 },
      );
    }
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
