import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { GameItem } from "@/models/GameItem";
import { GameProgress } from "@/models/GameProgress";
import User from "@/models/User";
import { getUserFromRequest } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id, answer } = await req.json();

    await connectDB();

    const item = await GameItem.findById(id);
    if (!item)
      return NextResponse.json({ error: "Item not found" }, { status: 404 });

    const isCorrect = item.answer.toLowerCase() === answer.toLowerCase().trim();

    if (isCorrect) {
      await GameProgress.findOneAndUpdate(
        { userId: user.userId },
        { $addToSet: { answeredIds: id } },
        { upsert: true },
      );

      const xp = Math.floor(Math.random() * 11) + 5; // 5 to 15
      const coins = Math.floor(Math.random() * 4) + 2; // 2 to 5

      await User.findByIdAndUpdate(user.userId, {
        $inc: { xp, coins },
      });

      return NextResponse.json({
        correct: true,
        xp,
        coins,
        answer: item.answer,
      });
    } else {
      return NextResponse.json({ correct: false, answer: item.answer });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
