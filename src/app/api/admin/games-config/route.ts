import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import GameConfig from "@/models/GameConfig";
import { getUserFromRequest } from "@/lib/auth";
import { gameConfigSchema } from "@/lib/validations";
import {
  DEFAULT_GAME_CONFIG,
  sanitizeGameConfig,
  withEffectiveGames,
} from "@/lib/game-catalog";

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    await connectDB();

    const doc = await GameConfig.findOne({ key: "main" }).lean();
    const merged = sanitizeGameConfig(
      doc
        ? {
            rotationSize: doc.rotationSize,
            items: doc.items,
          }
        : DEFAULT_GAME_CONFIG,
    );

    const { games } = withEffectiveGames(merged);

    return NextResponse.json({
      success: true,
      data: {
        config: merged,
        games,
      },
    });
  } catch (error) {
    console.error("[Admin Games Config GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    const body = await req.json();
    const parsed = gameConfigSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.errors[0]?.message ?? "Invalid payload",
        },
        { status: 400 },
      );
    }

    const safeConfig = sanitizeGameConfig(parsed.data);

    await connectDB();

    await GameConfig.findOneAndUpdate(
      { key: "main" },
      {
        $set: {
          rotationSize: safeConfig.rotationSize,
          items: safeConfig.items,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );

    const { games } = withEffectiveGames(safeConfig);

    return NextResponse.json({
      success: true,
      data: {
        config: safeConfig,
        games,
      },
    });
  } catch (error) {
    console.error("[Admin Games Config PUT]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
