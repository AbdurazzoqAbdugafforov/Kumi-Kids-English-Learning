export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import Progress from "@/backend/models/Progress";
import "@/backend/models/Test";
import { getUserFromRequest } from "@/backend/auth/jwt";

// GET /api/analytics — score & time analytics for the current user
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

    // Last 30 days of progress
    const since = new Date();
    since.setDate(since.getDate() - 30);

    const records = await Progress.find({
      userId: authUser.userId,
      date: { $gte: since },
    })
      .populate("testId", "title difficulty category")
      .sort({ date: 1 })
      .lean();

    // Score trend (daily average)
    const dailyMap: Record<
      string,
      { totalScore: number; count: number; totalTime: number }
    > = {};
    for (const r of records) {
      const day = r.date.toISOString().split("T")[0];
      if (!dailyMap[day])
        dailyMap[day] = { totalScore: 0, count: 0, totalTime: 0 };
      dailyMap[day].totalScore += r.score;
      dailyMap[day].totalTime += r.timeSpent;
      dailyMap[day].count += 1;
    }

    const scoreTrend = Object.entries(dailyMap).map(([date, v]) => ({
      date,
      avgScore: Math.round(v.totalScore / v.count),
      avgTime: Math.round(v.totalTime / v.count),
      sessions: v.count,
    }));

    // Category breakdown
    const categoryMap: Record<string, { total: number; count: number }> = {};
    for (const r of records) {
      const cat = (r.testId as any)?.category ?? "Unknown";
      if (!categoryMap[cat]) categoryMap[cat] = { total: 0, count: 0 };
      categoryMap[cat].total += r.score;
      categoryMap[cat].count += 1;
    }
    const categoryBreakdown = Object.entries(categoryMap).map(
      ([category, v]) => ({
        category,
        avgScore: Math.round(v.total / v.count),
        sessions: v.count,
      }),
    );

    return NextResponse.json(
      {
        success: true,
        data: { scoreTrend, categoryBreakdown, totalSessions: records.length },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Analytics]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
