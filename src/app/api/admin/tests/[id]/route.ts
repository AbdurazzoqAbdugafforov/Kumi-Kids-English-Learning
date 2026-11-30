import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import Test from "@/backend/models/Test";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { updateTestSchema } from "@/shared/validations/schemas";
import mongoose from "mongoose";

interface RouteContext {
  params: { id: string };
}

// Admin — UPDATE test
export async function PUT(req: NextRequest, { params }: RouteContext) {
  try {
    const user = getUserFromRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    if (!mongoose.isValidObjectId(params.id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID" },
        { status: 400 },
      );
    }

    const body = await req.json();
    const parsed = updateTestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.errors[0].message },
        { status: 400 },
      );
    }

    await connectDB();

    const test = await Test.findByIdAndUpdate(params.id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!test) {
      return NextResponse.json(
        { success: false, message: "Test not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: { test } });
  } catch (error) {
    console.error("[Admin Test PUT]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

// Admin — DELETE test
export async function DELETE(req: NextRequest, { params }: RouteContext) {
  try {
    const user = getUserFromRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    if (!mongoose.isValidObjectId(params.id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID" },
        { status: 400 },
      );
    }

    await connectDB();

    const test = await Test.findByIdAndDelete(params.id);
    if (!test) {
      return NextResponse.json(
        { success: false, message: "Test not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Test deleted successfully",
    });
  } catch (error) {
    console.error("[Admin Test DELETE]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
