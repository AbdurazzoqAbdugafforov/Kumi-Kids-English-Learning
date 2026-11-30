import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { calculateLevel } from "@/shared/utils/utils";

const ALLOWED_SOURCES = new Set([
  "missing-word",
  "category-pick",
  "lucky-machine",
]);

export async function POST(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = (await req.json()) as {
      xp?: number;
      coins?: number;
      source?: string;
    };

    const source = String(body.source ?? "").trim();
    const xp = Number(body.xp ?? 0);
    const coins = Number(body.coins ?? 0);

    if (!ALLOWED_SOURCES.has(source)) {
      return NextResponse.json(
        { success: false, message: "Invalid reward source" },
        { status: 400 },
      );
    }

    if (!Number.isFinite(xp) || !Number.isFinite(coins)) {
      return NextResponse.json(
        { success: false, message: "Invalid reward payload" },
        { status: 400 },
      );
    }

    const safeXp = Math.max(0, Math.min(200, Math.floor(xp)));
    const safeCoins = Math.max(0, Math.min(100, Math.floor(coins)));

    await connectDB();

    const user = await User.findById(authUser.userId);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    user.xp += safeXp;
    user.coins += safeCoins;
    user.level = calculateLevel(user.xp);
    await user.save();

    return NextResponse.json(
      {
        success: true,
        data: {
          source,
          xpGranted: safeXp,
          coinsGranted: safeCoins,
          newXP: user.xp,
          newCoins: user.coins,
          newLevel: user.level,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Progress Game Reward]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
