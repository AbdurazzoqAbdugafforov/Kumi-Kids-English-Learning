import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/backend/db/mongoose";
import { GameItem } from "@/backend/models/GameItem";
import { getUserFromRequest } from "@/backend/auth/jwt";

export async function POST(req: NextRequest) {
  try {
    const user = getUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const id = typeof body?.id === "string" ? body.id : "";
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid item id" }, { status: 400 });
    }

    await connectDB();
    const deleted = await GameItem.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Admin GameItems Delete]", error);
    return NextResponse.json(
      { error: "Failed to delete game item" },
      { status: 500 },
    );
  }
}
