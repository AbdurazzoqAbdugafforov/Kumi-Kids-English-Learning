export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import Progress from "@/backend/models/Progress";
import Test from "@/backend/models/Test";
import User from "@/backend/models/User";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { submitProgressSchema } from "@/shared/validations/schemas";
import { xpForScore, streakMultiplier, calculateLevel } from "@/shared/utils/utils";
import mongoose from "mongoose";

// POST /api/progress — submit test results
export async function POST(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = await req.json();
    const parsed = submitProgressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.errors[0].message },
        { status: 400 },
      );
    }

    await connectDB();

    const { testId, timeSpent, answers } = parsed.data;

    if (!mongoose.isValidObjectId(testId)) {
      return NextResponse.json(
        { success: false, message: "Invalid testId" },
        { status: 400 },
      );
    }

    const test = await Test.findById(testId);
    if (!test) {
      return NextResponse.json(
        { success: false, message: "Test not found" },
        { status: 404 },
      );
    }

    const normalize = (value: string) => value.trim().toLowerCase();

    // Deduplicate answers by questionId to prevent score inflation
    const seenQuestions = new Set<string>();
    const evaluatedAnswers = answers
      .filter((item) => {
        if (!mongoose.isValidObjectId(item.questionId)) return false;
        if (seenQuestions.has(item.questionId)) return false;
        seenQuestions.add(item.questionId);
        return true;
      })
      .map((item) => {
        const matchedQuestion = test.questions.find(
          (question) => question._id.toString() === item.questionId,
        );

        const correct = matchedQuestion
          ? normalize(item.selected) === normalize(matchedQuestion.answer)
          : false;

        return {
          questionId: item.questionId,
          selected: item.selected,
          correct,
        };
      });

    const correctCount = evaluatedAnswers.filter((item) => item.correct).length;
    const rawScore =
      test.questions.length > 0
        ? Math.round((correctCount / test.questions.length) * 100)
        : 0;
    // Pass = score ≥ 70% → record as 100%; fail → keep raw score
    const calculatedScore = rawScore >= 70 ? 100 : rawScore;

    // Calculate XP with streak multiplier
    const dbUser = await User.findById(authUser.userId);
    if (!dbUser) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    const baseXP = xpForScore(calculatedScore, test.difficulty);
    const bonus = streakMultiplier(dbUser.streak);
    const xpEarned = Math.round(baseXP * bonus);

    // Create progress record
    const progress = await Progress.create({
      userId: authUser.userId,
      testId,
      score: calculatedScore,
      timeSpent,
      answers: evaluatedAnswers,
      xpEarned,
    });

    // Update user XP, level, and completed tests
    dbUser.xp += xpEarned;
    dbUser.level = calculateLevel(dbUser.xp);
    if (!dbUser.completed_tests.some((id) => id.toString() === testId)) {
      dbUser.completed_tests.push(new mongoose.Types.ObjectId(testId));
    }
    await dbUser.save();

    return NextResponse.json(
      {
        success: true,
        data: {
          progress,
          xpEarned,
          newXP: dbUser.xp,
          newLevel: dbUser.level,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[Progress POST]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

// GET /api/progress — get current user's progress history
export async function GET(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    await connectDB();

    const { searchParams } = new URL(req.url);
    const rawLimit = parseInt(searchParams.get("limit") || "20", 10);
    const limit = Number.isNaN(rawLimit)
      ? 20
      : Math.max(1, Math.min(100, rawLimit));

    const records = await Progress.find({ userId: authUser.userId })
      .populate("testId", "title difficulty category")
      .sort({ date: -1 })
      .limit(limit)
      .lean();

    return NextResponse.json(
      { success: true, data: { records } },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Progress GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
