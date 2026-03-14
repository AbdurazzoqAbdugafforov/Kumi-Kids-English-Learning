import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Test from "@/models/Test";
import { getUserFromRequest } from "@/lib/auth";
import { createTestSchema } from "@/lib/validations";

// Admin only — GET all tests (published + unpublished)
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

    const tests = await Test.find({})
      .select("-questions.answer")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, data: { tests } });
  } catch (error) {
    console.error("[Admin Tests GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

// Admin only — CREATE test
export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    const body = await req.json();
    const parsed = createTestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.errors[0].message },
        { status: 400 },
      );
    }

    await connectDB();

    const test = await Test.create({ ...parsed.data, createdBy: user.userId });

    return NextResponse.json(
      { success: true, data: { test } },
      { status: 201 },
    );
  } catch (error) {
    console.error("[Admin Tests POST]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
