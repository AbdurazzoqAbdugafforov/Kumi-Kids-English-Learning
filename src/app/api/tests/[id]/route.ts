export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import Test from "@/backend/models/Test";
import mongoose from "mongoose";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    if (!mongoose.isValidObjectId(params.id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID" },
        { status: 400 },
      );
    }

    await connectDB();

    const test = await Test.findOne({
      _id: params.id,
      isPublished: true,
    }).lean();

    if (!test) {
      return NextResponse.json(
        { success: false, message: "Test not found" },
        { status: 404 },
      );
    }

    // Strip answers from student view
    const safeTest = {
      ...test,
      questions: (test as any).questions.map((q: any) => {
        const { answer: _answer, ...rest } = q;
        return rest;
      }),
    };

    return NextResponse.json({ success: true, data: { test: safeTest } });
  } catch (error) {
    console.error("[Test GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
