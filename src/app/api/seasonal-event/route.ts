export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import Progress from "@/backend/models/Progress";
import SeasonalEvent from "@/backend/models/SeasonalEvent";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { SEASONAL_EVENT } from "@/shared/constants/gamification";
import { calculateLevel } from "@/shared/utils/utils";

type EventShape = {
  eventId: string;
  title: string;
  mission: string;
  rewardXp: number;
  rewardCoins: number;
  startsAt?: Date | string;
  endsAt: Date | string;
  requirements: { weeklySessions: number; minAverageScore: number };
};

async function getActiveEvent(): Promise<EventShape | null> {
  const dbEvent = await SeasonalEvent.findOne({ isActive: true })
    .sort({ createdAt: -1 })
    .lean();
  if (dbEvent) {
    const now = new Date();
    const startsAt = dbEvent.startsAt ? new Date(dbEvent.startsAt) : null;
    const endsAt = dbEvent.endsAt ? new Date(dbEvent.endsAt) : null;
    if (startsAt && now < startsAt) return null;
    if (endsAt && now > endsAt) return null;
    return dbEvent as unknown as EventShape;
  }

  const anyEvent = await SeasonalEvent.findOne({})
    .select("_id")
    .lean();

  if (!anyEvent) {
    const now = new Date();
    const startsAt = SEASONAL_EVENT.startsAt
      ? new Date(SEASONAL_EVENT.startsAt)
      : null;
    const endsAt = new Date(SEASONAL_EVENT.endsAt);
    if (startsAt && now < startsAt) return null;
    if (now > endsAt) return null;
    return {
      eventId: SEASONAL_EVENT.id,
      title: SEASONAL_EVENT.title,
      mission: SEASONAL_EVENT.mission,
      rewardXp: SEASONAL_EVENT.rewardXp,
      rewardCoins: SEASONAL_EVENT.rewardCoins,
      startsAt: SEASONAL_EVENT.startsAt,
      endsAt: SEASONAL_EVENT.endsAt,
      requirements: {
        weeklySessions: SEASONAL_EVENT.requirements.weeklySessions,
        minAverageScore: SEASONAL_EVENT.requirements.minAverageScore,
      },
    };
  }

  return null;
}

function getWeekStart(now: Date) {
  const weekStart = new Date(now);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - 6);
  return weekStart;
}

async function getEventStatus(userId: string, event: EventShape) {
  const now = new Date();
  const startsAt = event.startsAt ? new Date(event.startsAt) : null;
  const notStarted = startsAt ? now < startsAt : false;
  const expired = now > new Date(event.endsAt);
  const weekStart = getWeekStart(now);

  const rows = await Progress.find({
    userId,
    date: { $gte: weekStart, $lte: now },
  })
    .select("score")
    .lean();

  // Clamp sessionsCompleted for display logic
  const sessionsCompleted = rows.length;
  const sessionsDisplay = Math.min(
    sessionsCompleted,
    event.requirements.weeklySessions,
  );
  const averageScore = sessionsCompleted
    ? Math.round(
        rows.reduce((sum, row) => sum + (row.score ?? 0), 0) /
          sessionsCompleted,
      )
    : 0;

  const requiredSessions = event.requirements.weeklySessions;
  const requiredAverage = event.requirements.minAverageScore;

  // Mission is only complete if enough tests AND average is high enough
  const missionComplete =
    !expired &&
    !notStarted &&
    sessionsCompleted >= requiredSessions &&
    averageScore >= requiredAverage;

  // Show status for UI: missionComplete, eligible, expired
  return {
    expired,
    notStarted,
    eligible:
      !expired &&
      !notStarted &&
      sessionsCompleted >= requiredSessions &&
      averageScore >= requiredAverage,
    missionComplete,
    progress: {
      sessionsCompleted,
      sessionsDisplay,
      requiredSessions,
      averageScore,
      requiredAverage,
    },
  };
}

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

    const user = await User.findById(authUser.userId)
      .select("coins xp seasonalClaims")
      .lean();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    const event = await getActiveEvent();
    if (!event) {
      return NextResponse.json(
        { success: false, message: "Event is not active" },
        { status: 404 },
      );
    }
    const claims = user.seasonalClaims ?? [];
    const claimed = claims.includes(event.eventId);
    const status = await getEventStatus(authUser.userId, event);

    return NextResponse.json({
      success: true,
      data: {
        event,
        claimed,
        status,
        user: {
          coins: user.coins ?? 0,
          xp: user.xp ?? 0,
        },
      },
    });
  } catch (error) {
    console.error("[SeasonalEvent GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    await connectDB();

    const user = await User.findById(authUser.userId);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    const event = await getActiveEvent();
    if (!event) {
      return NextResponse.json(
        { success: false, message: "Event is not active" },
        { status: 404 },
      );
    }
    const claims = user.seasonalClaims ?? [];
    if (claims.includes(event.eventId)) {
      return NextResponse.json(
        { success: false, message: "Reward already claimed" },
        { status: 409 },
      );
    }

    const status = await getEventStatus(authUser.userId, event);
    if (status.expired) {
      return NextResponse.json(
        { success: false, message: "This event has ended" },
        { status: 400 },
      );
    }
    if (status.notStarted) {
      return NextResponse.json(
        { success: false, message: "This event has not started yet" },
        { status: 400 },
      );
    }

    if (!status.eligible) {
      return NextResponse.json(
        { success: false, message: "Mission is not completed yet" },
        { status: 400 },
      );
    }

    const updatedUser = await User.findOneAndUpdate(
      {
        _id: authUser.userId,
        seasonalClaims: { $ne: event.eventId },
      },
      {
        $addToSet: { seasonalClaims: event.eventId },
        $inc: { coins: event.rewardCoins, xp: event.rewardXp },
      },
      { new: true },
    );

    if (!updatedUser) {
      return NextResponse.json(
        { success: false, message: "Reward already claimed" },
        { status: 409 },
      );
    }

    const newLevel = calculateLevel(updatedUser.xp ?? 0);
    if (updatedUser.level !== newLevel) {
      updatedUser.level = newLevel;
      await updatedUser.save();
    }

    return NextResponse.json({
      success: true,
      data: {
        event,
        claimed: true,
        status: { ...status, eligible: true, expired: false },
        user: {
          coins: updatedUser.coins,
          xp: updatedUser.xp,
          level: updatedUser.level,
        },
      },
    });
  } catch (error) {
    console.error("[SeasonalEvent POST]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
