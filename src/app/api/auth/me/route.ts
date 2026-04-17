import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import "@/models/Test";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const payload = getUserFromRequest(req);
    if (!payload) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 },
      );
    }

    await connectDB();

    const user = await User.findById(payload.userId).select("-password").lean();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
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
  } catch (error) {
    console.error("[Me]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
