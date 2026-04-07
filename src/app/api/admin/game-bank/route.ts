import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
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
    const user = getUserFromRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    const { searchParams } = new URL(req.url);
    const gameId = (searchParams.get("gameId") ?? "").trim();
    const allParam = (searchParams.get("all") ?? "").toLowerCase();
    const pageParam = Number(searchParams.get("page") ?? 1);
    const limitParam = Number(searchParams.get("limit") ?? 50);

    const loadAll = allParam === "1" || allParam === "true";
    const page = Number.isFinite(pageParam)
      ? Math.max(1, Math.trunc(pageParam))
      : 1;
    const limit = Number.isFinite(limitParam)
      ? Math.min(500, Math.max(1, Math.trunc(limitParam)))
      : 50;

    await connectDB();

    if (!gameId) {
      const docs = await GameBank.find({
        gameId: { $in: Array.from(ALLOWED_GAME_IDS) },
      })
        .select("gameId items updatedAt")
        .lean();

      const byGameId = new Map(
        docs.map((doc) => [
          String(doc.gameId),
          {
            gameId: String(doc.gameId),
            count: Array.isArray(doc.items) ? doc.items.length : 0,
            updatedAt: doc.updatedAt ?? null,
          },
        ]),
      );

      const stats = Array.from(ALLOWED_GAME_IDS).map(
        (id) =>
          byGameId.get(id) ?? {
            gameId: id,
            count: 0,
            updatedAt: null,
          },
      );

      return NextResponse.json({
        success: true,
        data: { stats },
      });
    }

    if (!ALLOWED_GAME_IDS.has(gameId)) {
      return NextResponse.json(
        { success: false, message: "Invalid gameId" },
        { status: 400 },
      );
    }

    const doc = await GameBank.findOne({ gameId }).lean();
    const allItems = Array.isArray(doc?.items) ? doc.items : [];

    if (loadAll) {
      return NextResponse.json({
        success: true,
        data: {
          gameId,
          items: allItems,
          pagination: {
            page: 1,
            limit: allItems.length || 1,
            total: allItems.length,
            totalPages: 1,
            hasPrev: false,
            hasNext: false,
            all: true,
          },
        },
      });
    }

    const total = allItems.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const items = allItems.slice((safePage - 1) * limit, safePage * limit);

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
          all: false,
        },
      },
    });
  } catch (error) {
    console.error("[Admin Game Bank GET]", error);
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
    const gameId = String(body?.gameId ?? "").trim();
    const items = body?.items;

    if (!ALLOWED_GAME_IDS.has(gameId)) {
      return NextResponse.json(
        { success: false, message: "Invalid gameId" },
        { status: 400 },
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, message: "items must be a non-empty array" },
        { status: 400 },
      );
    }

    await connectDB();

    await GameBank.findOneAndUpdate(
      { gameId },
      { $set: { gameId, items } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );

    return NextResponse.json({
      success: true,
      data: {
        gameId,
        items,
      },
    });
  } catch (error) {
    console.error("[Admin Game Bank PUT]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
