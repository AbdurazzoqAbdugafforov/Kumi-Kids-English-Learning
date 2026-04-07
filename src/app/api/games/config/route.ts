import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import GameConfig from "@/models/GameConfig";
import {
  DEFAULT_GAME_CONFIG,
  sanitizeGameConfig,
  withEffectiveGames,
} from "@/lib/game-catalog";

export async function GET() {
  try {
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
    console.error("[Games Config GET]", error);
    const { games } = withEffectiveGames(DEFAULT_GAME_CONFIG);
    return NextResponse.json({
      success: true,
      data: {
        config: DEFAULT_GAME_CONFIG,
        games,
      },
    });
  }
}
