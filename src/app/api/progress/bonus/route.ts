import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { calculateLevel } from "@/shared/utils/utils";

const BONUS_BY_REASON: Record<string, number> = {
  daily_quest: 50,
  streak_restart: 20,
};

export async function POST(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = (await req.json()) as { reason?: string };
    const reason = (body.reason ?? "").trim();
    const bonus = BONUS_BY_REASON[reason];

    if (!bonus) {
      return NextResponse.json(
        { success: false, message: "Invalid bonus reason" },
        { status: 400 },
      );
    }

    await connectDB();

    const user = await User.findById(authUser.userId);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    user.xp += bonus;
    user.level = calculateLevel(user.xp);
    await user.save();

    return NextResponse.json(
      {
        success: true,
        data: {
          bonus,
          reason,
          newXP: user.xp,
          newLevel: user.level,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Progress Bonus]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
