export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import { GameItem } from "@/backend/models/GameItem";
import { GameProgress } from "@/backend/models/GameProgress";
import { getUserFromRequest } from "@/backend/auth/jwt";

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const searchParams = req.nextUrl.searchParams;
    const type = searchParams.get("type");

    await connectDB();

    const query: any = {};
    if (type) query.type = type;

    const progress = await GameProgress.findOneAndUpdate(
      { userId: user.userId },
      { $setOnInsert: { userId: user.userId, answeredIds: [] } },
      { upsert: true, new: true },
    );

    const answeredIds = progress?.answeredIds || [];

    // Prioritize unanswered questions
    let items = await GameItem.find({ ...query, _id: { $nin: answeredIds } });

    // If all are answered, get any random one
    if (items.length === 0) {
      items = await GameItem.find(query);
    }

    if (items.length === 0) {
      return NextResponse.json({ error: "No games found" }, { status: 404 });
    }

    const randomItem = items[Math.floor(Math.random() * items.length)];

    return NextResponse.json({
      _id: randomItem._id,
      type: randomItem.type,
      question: randomItem.question,
      options: randomItem.options,
      ...(randomItem.type === "listen" ? { audioText: randomItem.answer } : {}),
    });
  } catch (error) {
    console.error("[Games Fetch]", error);
    return NextResponse.json(
      { error: "Failed to load game question" },
      { status: 500 },
    );
  }
}
