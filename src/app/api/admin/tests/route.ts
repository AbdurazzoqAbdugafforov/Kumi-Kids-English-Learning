export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import Test from "@/backend/models/Test";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { createTestSchema } from "@/shared/validations/schemas";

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

    // Allow bulk JSON uploads: accept array or { tests: [...] }
    const bulkPayload = Array.isArray(body?.tests)
      ? body.tests
      : Array.isArray(body)
        ? body
        : null;

    if (bulkPayload) {
      const parsedBulk = createTestSchema.array().safeParse(bulkPayload);
      if (!parsedBulk.success) {
        return NextResponse.json(
          { success: false, message: parsedBulk.error.errors[0].message },
          { status: 400 },
        );
      }

      await connectDB();

      const tests = await Test.insertMany(
        parsedBulk.data.map((t) => ({ ...t, createdBy: user.userId })),
      );

      return NextResponse.json(
        { success: true, data: { tests } },
        { status: 201 },
      );
    }

    const singlePayload = body?.tests ?? body;
    const parsedSingle = createTestSchema.safeParse(singlePayload);
    if (!parsedSingle.success) {
      return NextResponse.json(
        { success: false, message: parsedSingle.error.errors[0].message },
        { status: 400 },
      );
    }

    await connectDB();

    const test = await Test.create({
      ...parsedSingle.data,
      createdBy: user.userId,
    });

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
