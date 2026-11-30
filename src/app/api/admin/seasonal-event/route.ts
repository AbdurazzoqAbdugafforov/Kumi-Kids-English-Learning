export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import SeasonalEvent from "@/backend/models/SeasonalEvent";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { SEASONAL_EVENT } from "@/shared/constants/gamification";

function parseDateLocal(input: string) {
  const [datePart, timePart] = input.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour = 0, minute = 0] = (timePart ?? "").split(":").map(Number);
  return new Date(year, month - 1, day, hour, minute, 0, 0);
}

function atSevenAM(input: string | Date) {
  const base =
    input instanceof Date ? new Date(input) : parseDateLocal(String(input));
  base.setHours(7, 0, 0, 0);
  return base;
}

async function getActiveEvent() {
  const existingEvent = await SeasonalEvent.findOne({ isActive: true })
    .sort({ createdAt: -1 })
    .lean();

  if (existingEvent) return existingEvent;

  const anyEvent = await SeasonalEvent.findOne({})
    .select("_id")
    .lean();

  if (!anyEvent) {
    const createdEvent = await SeasonalEvent.create({
      eventId: SEASONAL_EVENT.id,
      title: SEASONAL_EVENT.title,
      mission: SEASONAL_EVENT.mission,
      rewardXp: SEASONAL_EVENT.rewardXp,
      rewardCoins: SEASONAL_EVENT.rewardCoins,
      startsAt: atSevenAM(SEASONAL_EVENT.startsAt),
      endsAt: new Date(SEASONAL_EVENT.endsAt),
      requirements: {
        weeklySessions: SEASONAL_EVENT.requirements.weeklySessions,
        minAverageScore: SEASONAL_EVENT.requirements.minAverageScore,
      },
      isActive: true,
    });

    return createdEvent.toObject();
  }

  return null;
}

// GET /api/admin/seasonal-event — current event + claim stats
export async function GET(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser || authUser.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    await connectDB();
    const event = await getActiveEvent();
    if (!event) {
      return NextResponse.json(
        { success: false, message: "Active event not found" },
        { status: 404 },
      );
    }

    const claimCount = await User.countDocuments({
      seasonalClaims: event.eventId,
    });

    return NextResponse.json({
      success: true,
      data: { event, claimCount },
    });
  } catch (error) {
    console.error("[Admin SeasonalEvent GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

// PUT /api/admin/seasonal-event — update event config
export async function PUT(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser || authUser.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    const body = await req.json();
    const {
      title,
      mission,
      rewardXp,
      rewardCoins,
      startsAt,
      endsAt,
      weeklySessions,
      minAverageScore,
      isActive,
    } = body;

    await connectDB();
    const event =
      (await SeasonalEvent.findOne({ isActive: true }).sort({ createdAt: -1 })) ||
      (await SeasonalEvent.findOne({}).sort({ createdAt: -1 }));

    if (!event) {
      return NextResponse.json(
        { success: false, message: "Event not found" },
        { status: 404 },
      );
    }

    if (title !== undefined) event.title = String(title).trim();
    if (mission !== undefined) event.mission = String(mission).trim();
    if (rewardXp !== undefined) {
      const val = Number(rewardXp);
      if (!Number.isFinite(val) || val < 0) {
        return NextResponse.json(
          { success: false, message: "Invalid rewardXp" },
          { status: 400 },
        );
      }
      event.rewardXp = val;
    }
    if (rewardCoins !== undefined) {
      const val = Number(rewardCoins);
      if (!Number.isFinite(val) || val < 0) {
        return NextResponse.json(
          { success: false, message: "Invalid rewardCoins" },
          { status: 400 },
        );
      }
      event.rewardCoins = val;
    }
    if (startsAt !== undefined) {
      const d = atSevenAM(startsAt);
      if (Number.isNaN(d.getTime())) {
        return NextResponse.json(
          { success: false, message: "Invalid startsAt date" },
          { status: 400 },
        );
      }
      event.startsAt = d;
    }
    if (endsAt !== undefined) {
      const d = new Date(endsAt);
      if (Number.isNaN(d.getTime())) {
        return NextResponse.json(
          { success: false, message: "Invalid endsAt date" },
          { status: 400 },
        );
      }
      event.endsAt = d;
    }
    if (weeklySessions !== undefined) {
      const val = Number(weeklySessions);
      if (!Number.isFinite(val) || val < 1) {
        return NextResponse.json(
          { success: false, message: "Invalid weeklySessions" },
          { status: 400 },
        );
      }
      event.requirements.weeklySessions = val;
    }
    if (minAverageScore !== undefined) {
      const val = Number(minAverageScore);
      if (!Number.isFinite(val) || val < 0 || val > 100) {
        return NextResponse.json(
          { success: false, message: "Invalid minAverageScore" },
          { status: 400 },
        );
      }
      event.requirements.minAverageScore = val;
    }
    if (isActive !== undefined) event.isActive = Boolean(isActive);

    await event.save();

    return NextResponse.json({ success: true, data: { event } });
  } catch (error) {
    console.error("[Admin SeasonalEvent PUT]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

// POST /api/admin/seasonal-event — action: "reset_claims" or "new_event"
export async function POST(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser || authUser.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    const body = await req.json();
    const action = body?.action as string;

    await connectDB();

    if (action === "reset_claims") {
      const event = await SeasonalEvent.findOne({ isActive: true })
        .sort({ createdAt: -1 })
        .lean();
      if (!event)
        return NextResponse.json(
          { success: false, message: "No active event" },
          { status: 404 },
        );

      await User.updateMany(
        { seasonalClaims: event.eventId },
        { $pull: { seasonalClaims: event.eventId } },
      );

      return NextResponse.json({
        success: true,
        data: { message: "All claims reset" },
      });
    }

    if (action === "new_event") {
      const {
        eventId,
        title,
        mission,
        rewardXp,
        rewardCoins,
        startsAt,
        endsAt,
        weeklySessions,
        minAverageScore,
      } = body;

      const cleanEventId = String(eventId ?? "").trim();
      const cleanTitle = String(title ?? "").trim();
      const cleanMission = String(mission ?? "").trim();

      if (
        !cleanEventId ||
        !cleanTitle ||
        !cleanMission ||
        !startsAt ||
        !endsAt
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "eventId, title, mission, startsAt, endsAt required",
          },
          { status: 400 },
        );
      }

      const duplicate = await SeasonalEvent.findOne({
        eventId: cleanEventId,
      })
        .select("_id")
        .lean();

      if (duplicate) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Bu eventId allaqachon mavjud. Iltimos boshqa eventId kiriting.",
          },
          { status: 409 },
        );
      }

      const parsedRewardXp = Number(rewardXp ?? 100);
      const parsedRewardCoins = Number(rewardCoins ?? 100);
      const parsedWeeklySessions = Number(weeklySessions ?? 3);
      const parsedMinAvg = Number(minAverageScore ?? 60);
      const parsedStartsAt = atSevenAM(startsAt);
      const parsedEndsAt = new Date(endsAt);

      if (
        !Number.isFinite(parsedRewardXp) ||
        parsedRewardXp < 0 ||
        !Number.isFinite(parsedRewardCoins) ||
        parsedRewardCoins < 0 ||
        !Number.isFinite(parsedWeeklySessions) ||
        parsedWeeklySessions < 1 ||
        !Number.isFinite(parsedMinAvg) ||
        parsedMinAvg < 0 ||
        parsedMinAvg > 100 ||
        Number.isNaN(parsedStartsAt.getTime()) ||
        Number.isNaN(parsedEndsAt.getTime())
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid event configuration values" },
          { status: 400 },
        );
      }

      // Deactivate all current events only after all inputs are validated
      await SeasonalEvent.updateMany({}, { isActive: false });

      const newEvent = await SeasonalEvent.create({
        eventId: cleanEventId,
        title: cleanTitle,
        mission: cleanMission,
        rewardXp: parsedRewardXp,
        rewardCoins: parsedRewardCoins,
        startsAt: parsedStartsAt,
        endsAt: parsedEndsAt,
        requirements: {
          weeklySessions: parsedWeeklySessions,
          minAverageScore: parsedMinAvg,
        },
        isActive: true,
      });

      return NextResponse.json(
        { success: true, data: { event: newEvent } },
        { status: 201 },
      );
    }

    return NextResponse.json(
      { success: false, message: "Unknown action" },
      { status: 400 },
    );
  } catch (error) {
    console.error("[Admin SeasonalEvent POST]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

// DELETE /api/admin/seasonal-event — deactivate current event
export async function DELETE(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser || authUser.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    await connectDB();

    const event = await SeasonalEvent.findOne({ isActive: true }).sort({
      createdAt: -1,
    });

    if (!event) {
      return NextResponse.json(
        { success: false, message: "Active event not found" },
        { status: 404 },
      );
    }

    event.isActive = false;
    await event.save();

    return NextResponse.json({
      success: true,
      data: { message: "Event deactivated" },
    });
  } catch (error) {
    console.error("[Admin SeasonalEvent DELETE]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
