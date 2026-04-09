import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { GameItem } from "@/models/GameItem";
import { GameProgress } from "@/models/GameProgress";
import { getUserFromRequest } from "@/lib/auth";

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

    let progress = await GameProgress.findOne({ userId: user.userId });
    if (!progress) {
      progress = await GameProgress.create({
        userId: user.userId,
        answeredIds: [],
      });
    }

    const answeredIds = progress.answeredIds || [];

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

    return NextResponse.json(randomItem);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
