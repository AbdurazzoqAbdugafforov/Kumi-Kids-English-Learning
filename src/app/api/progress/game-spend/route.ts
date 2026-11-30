import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import { getUserFromRequest } from "@/backend/auth/jwt";

const ALLOWED_SOURCES = new Set(["lucky-machine-spin", "house-builder-build"]);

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
      coins?: number;
      source?: string;
    };

    const source = String(body.source ?? "").trim();
    const coins = Number(body.coins ?? 0);

    if (!ALLOWED_SOURCES.has(source)) {
      return NextResponse.json(
        { success: false, message: "Invalid spend source" },
        { status: 400 },
      );
    }

    if (!Number.isFinite(coins)) {
      return NextResponse.json(
        { success: false, message: "Invalid spend amount" },
        { status: 400 },
      );
    }

    const spendCoins = Math.max(0, Math.min(100, Math.floor(coins)));
    if (spendCoins <= 0) {
      return NextResponse.json(
        { success: false, message: "Spend amount must be positive" },
        { status: 400 },
      );
    }

    await connectDB();

    const updatedUser = await User.findOneAndUpdate(
      { _id: authUser.userId, coins: { $gte: spendCoins } },
      { $inc: { coins: -spendCoins } },
      { new: true },
    );

    if (!updatedUser) {
      const exists = await User.exists({ _id: authUser.userId });
      if (!exists) {
        return NextResponse.json(
          { success: false, message: "User not found" },
          { status: 404 },
        );
      }
      return NextResponse.json(
        { success: false, message: "Not enough Kumi Dollar" },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          source,
          coinsSpent: spendCoins,
          newCoins: updatedUser.coins,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Progress Game Spend]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
