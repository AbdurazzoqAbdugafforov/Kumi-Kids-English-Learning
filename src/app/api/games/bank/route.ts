import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import GameBank from "@/models/GameBank";

const ALLOWED_GAME_IDS = new Set([
  "word-match",
  "animal-guess",
  "missing-word",
  "category-pick",
  "count100",
  "spelling",
  "flash-sprint",
  "rhyme-match",
]);

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const gameId = (searchParams.get("gameId") ?? "").trim();
    const pageParam = Number(searchParams.get("page") ?? 1);
    const limitParam = Number(searchParams.get("limit") ?? 30);
    const randomParam = (searchParams.get("random") ?? "").toLowerCase();

    const page = Number.isFinite(pageParam)
      ? Math.max(1, Math.trunc(pageParam))
      : 1;
    const limit = Number.isFinite(limitParam)
      ? Math.min(200, Math.max(1, Math.trunc(limitParam)))
      : 30;
    const useRandom = randomParam === "1" || randomParam === "true";

    if (!ALLOWED_GAME_IDS.has(gameId)) {
      return NextResponse.json(
        { success: false, message: "Invalid gameId" },
        { status: 400 },
      );
    }

    await connectDB();
    const doc = await GameBank.findOne({ gameId }).lean();
    const allItems = Array.isArray(doc?.items) ? doc.items : [];
    const total = allItems.length;

    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);

    const items = useRandom
      ? [...allItems].sort(() => Math.random() - 0.5).slice(0, limit)
      : allItems.slice((safePage - 1) * limit, safePage * limit);

    return NextResponse.json({
      success: true,
      data: {
        gameId,
        items,
        pagination: {
          page: safePage,
          limit,
          total,
          totalPages,
          hasPrev: safePage > 1,
          hasNext: safePage < totalPages,
          random: useRandom,
        },
      },
    });
  } catch (error) {
    console.error("[Game Bank GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
