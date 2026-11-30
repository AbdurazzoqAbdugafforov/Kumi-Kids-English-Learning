export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import Test from "@/backend/models/Test";
import { getUserFromRequest } from "@/backend/auth/jwt";

// GET /api/tests — list published tests (optionally filter by category/difficulty)
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const difficulty = searchParams.get("difficulty");
    const rawPage = parseInt(searchParams.get("page") || "1", 10);
    const rawLimit = parseInt(searchParams.get("limit") || "12", 10);
    const page = Number.isNaN(rawPage) ? 1 : Math.max(1, rawPage);
    const limit = Number.isNaN(rawLimit)
      ? 12
      : Math.max(1, Math.min(100, rawLimit));

    const query: Record<string, unknown> = { isPublished: true };
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;

    const [tests, total] = await Promise.all([
      Test.find(query)
        .select("-questions.answer") // never expose answers in list
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Test.countDocuments(query),
    ]);

    return NextResponse.json(
      {
        success: true,
        data: { tests, total, page, totalPages: Math.ceil(total / limit) },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Tests GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
