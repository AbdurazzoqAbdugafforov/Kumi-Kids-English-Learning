import { NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// GET /api/users/leaderboard — top 10 students by XP
export async function GET() {
  try {
    await connectDB();

    const leaders = await User.find({
      role: "student",
      email: { $not: /@kumieng\.com$/i },
    })
      .select("name avatar xp level streak")
      .sort({ xp: -1 })
      .limit(10)
      .lean();

    return NextResponse.json(
      { success: true, data: { leaders } },
      {
        status: 200,
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate, proxy-revalidate",
          Pragma: "no-cache",
          Expires: "0",
          "Surrogate-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("[Leaderboard]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
