export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/backend/db/mongoose";
import { GameItem } from "@/backend/models/GameItem";
import { getUserFromRequest } from "@/backend/auth/jwt";

const ALLOWED_TYPES = new Set(["quiz", "match", "translate", "listen"]);

function requireAdmin(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}

export async function GET(req: NextRequest) {
  try {
    const authError = requireAdmin(req);
    if (authError) return authError;

    await connectDB();
    const items = await GameItem.find().sort({ createdAt: -1 });
    return NextResponse.json(items);
  } catch (error) {
    console.error("[Admin GameItems GET]", error);
    return NextResponse.json(
      { error: "Failed to load game items" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const authError = requireAdmin(req);
    if (authError) return authError;

    const body = await req.json();
    const type = typeof body?.type === "string" ? body.type.trim() : "";
    const question =
      typeof body?.question === "string" ? body.question.trim() : "";
    const answer = typeof body?.answer === "string" ? body.answer.trim() : "";
    const options = Array.isArray(body?.options)
      ? body.options
          .filter((opt: unknown): opt is string => typeof opt === "string")
          .map((opt: string) => opt.trim())
          .filter(Boolean)
      : [];

    if (!ALLOWED_TYPES.has(type) || !question || !answer) {
      return NextResponse.json(
        { error: "Valid type, question, and answer are required" },
        { status: 400 },
      );
    }

    await connectDB();
    const newItem = await GameItem.create({ type, question, options, answer });
    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    console.error("[Admin GameItems POST]", error);
    return NextResponse.json(
      { error: "Failed to create game item" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const authError = requireAdmin(req);
    if (authError) return authError;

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
    console.error("[Admin GameItems DELETE]", error);
    return NextResponse.json(
      { error: "Failed to delete game item" },
      { status: 500 },
    );
  }
}
