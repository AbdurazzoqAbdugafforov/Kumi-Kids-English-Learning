import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import { getUserFromRequest } from "@/backend/auth/jwt";

// PATCH — change role
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const caller = getUserFromRequest(req);
    if (!caller || caller.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }
    if (!mongoose.isValidObjectId(params.id)) {
      return NextResponse.json(
        { success: false, message: "Invalid user id" },
        { status: 400 },
      );
    }
    await connectDB();
    const body = await req.json();

    const updateData: Record<string, string> = {};
    if (body?.role && ["student", "admin"].includes(body.role)) {
      updateData.role = body.role;
    }
    if (body?.plan && ["free", "pro", "premium"].includes(body.plan)) {
      updateData.plan = body.plan;
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { success: false, message: "Invalid updates" },
        { status: 400 },
      );
    }
    const updated = await User.findByIdAndUpdate(params.id, updateData, {
      new: true,
      runValidators: true,
      select: "-password",
    }).lean();
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, data: { user: updated } });
  } catch (error) {
    console.error("[Admin Users PATCH/:id]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

// DELETE — remove user
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const caller = getUserFromRequest(req);
    if (!caller || caller.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }
    if (!mongoose.isValidObjectId(params.id)) {
      return NextResponse.json(
        { success: false, message: "Invalid user id" },
        { status: 400 },
      );
    }
    await connectDB();
    const deleted = await User.findByIdAndDelete(params.id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, data: { deleted: true } });
  } catch (error) {
    console.error("[Admin Users DELETE/:id]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
