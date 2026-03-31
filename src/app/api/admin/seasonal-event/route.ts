import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import SeasonalEvent from "@/models/SeasonalEvent";
import { getUserFromRequest } from "@/lib/auth";
import { SEASONAL_EVENT } from "@/lib/gamification";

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
    const event = await SeasonalEvent.findOne({ isActive: true }).sort({
      createdAt: -1,
    });

    if (!event) {
      return NextResponse.json(
        { success: false, message: "Event not found" },
        { status: 404 },
      );
    }

    if (title !== undefined) event.title = String(title).trim();
    if (mission !== undefined) event.mission = String(mission).trim();
    if (rewardXp !== undefined) event.rewardXp = Number(rewardXp);
    if (rewardCoins !== undefined) event.rewardCoins = Number(rewardCoins);
    if (startsAt !== undefined) event.startsAt = atSevenAM(startsAt);
    if (endsAt !== undefined) event.endsAt = new Date(endsAt);
    if (weeklySessions !== undefined)
      event.requirements.weeklySessions = Number(weeklySessions);
    if (minAverageScore !== undefined)
      event.requirements.minAverageScore = Number(minAverageScore);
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

      // Deactivate all current events
      await SeasonalEvent.updateMany({}, { isActive: false });

      const newEvent = await SeasonalEvent.create({
        eventId: cleanEventId,
        title: cleanTitle,
        mission: cleanMission,
        rewardXp: Number(rewardXp ?? 100),
        rewardCoins: Number(rewardCoins ?? 100),
        startsAt: atSevenAM(startsAt),
        endsAt: new Date(endsAt),
        requirements: {
          weeklySessions: Number(weeklySessions ?? 3),
          minAverageScore: Number(minAverageScore ?? 60),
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
