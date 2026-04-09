import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { GameItem } from "@/models/GameItem";

export async function POST(req: NextRequest) {
  try {
    const { id } = await req.json();
    await connectDB();
    await GameItem.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
