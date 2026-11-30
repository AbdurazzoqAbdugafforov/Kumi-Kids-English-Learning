import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/backend/db/mongoose";
import { GameItem } from "@/backend/models/GameItem";
import { GameProgress } from "@/backend/models/GameProgress";
import User from "@/backend/models/User";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { calculateLevel } from "@/shared/utils/utils";

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const id = typeof body?.id === "string" ? body.id : "";
    const answer = typeof body?.answer === "string" ? body.answer : "";

    if (!mongoose.isValidObjectId(id) || !answer.trim()) {
      return NextResponse.json(
        { error: "Valid id and answer are required" },
        { status: 400 },
      );
    }

    await connectDB();

    const item = await GameItem.findById(id);
    if (!item)
      return NextResponse.json({ error: "Item not found" }, { status: 404 });

    const isCorrect =
      item.answer.toLowerCase().trim() === answer.toLowerCase().trim();

    if (isCorrect) {
      const existingProgress = await GameProgress.findOne({
        userId: user.userId,
      }).lean();
      const alreadyAnswered = (existingProgress?.answeredIds || []).some(
        (answeredId) => answeredId.toString() === id,
      );

      await GameProgress.findOneAndUpdate(
        { userId: user.userId },
        { $addToSet: { answeredIds: id } },
        { upsert: true },
      );

      let xp = 0;
      let coins = 0;

      if (!alreadyAnswered) {
        xp = Math.floor(Math.random() * 11) + 5; // 5 to 15
        coins = Math.floor(Math.random() * 4) + 2; // 2 to 5

        const dbUser = await User.findById(user.userId);
        if (dbUser) {
          dbUser.xp += xp;
          dbUser.coins += coins;
          dbUser.level = calculateLevel(dbUser.xp);
          await dbUser.save();
        }
      }

      return NextResponse.json({
        correct: true,
        xp,
        coins,
        alreadyAnswered,
        answer: item.answer,
      });
    } else {
      return NextResponse.json({ correct: false, answer: item.answer });
    }
  } catch (error) {
    console.error("[Games Check]", error);
    return NextResponse.json(
      { error: "Failed to check answer" },
      { status: 500 },
    );
  }
}
