export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import { getUserFromRequest } from "@/backend/auth/jwt";

// GET all users (admin only)
export async function GET(req: NextRequest) {
  try {
    const caller = getUserFromRequest(req);
    if (!caller || caller.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }
    await connectDB();
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json({ success: true, data: { users } });
  } catch (error) {
    console.error("[Admin Users GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
