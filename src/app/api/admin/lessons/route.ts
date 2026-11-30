export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import { Lesson } from "@/backend/models/Lesson";
import { getUserFromRequest } from "@/backend/auth/jwt";

export async function GET(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }
    await connectDB();
    const lessons = await Lesson.find().sort({ day: 1 }).lean();
    return NextResponse.json({ success: true, data: { lessons } });
  } catch (error) {
    console.error("[Admin Lessons GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }
    await connectDB();
    const body = await req.json();
    const lesson = await Lesson.create(body);
    return NextResponse.json(
      { success: true, data: { lesson } },
      { status: 201 },
    );
  } catch (error) {
    console.error("[Admin Lessons POST]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
