import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { GameItem } from "@/models/GameItem";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const items = await GameItem.find().sort({ createdAt: -1 });
    return NextResponse.json(items);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    await connectDB();

    const newItem = await GameItem.create(body);
    return NextResponse.json(newItem, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
