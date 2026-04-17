import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { getUserFromRequest } from "@/lib/auth";
import { normalizeAvatarValue } from "@/lib/avatar";

// PATCH /api/profile — update name and/or avatar
export async function PATCH(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = await req.json();
    const { name, avatar, learningFocus } = body as {
      name?: string;
      avatar?: string;
      learningFocus?: string;
    };

    const updates: Record<string, string> = {};

    if (name !== undefined) {
      const trimmed = name.trim();
      if (trimmed.length < 2 || trimmed.length > 50) {
        return NextResponse.json(
          { success: false, message: "Name must be 2–50 characters" },
          { status: 400 },
        );
      }
      updates.name = trimmed;
    }

    if (avatar !== undefined) {
      updates.avatar = normalizeAvatarValue(avatar);
    }

    if (learningFocus !== undefined) {
      if (
        [
          "vocabulary",
          "reading",
          "listening",
          "grammar",
          "speaking",
          "none",
        ].includes(learningFocus)
      ) {
        updates.learningFocus = learningFocus;
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, message: "Nothing to update" },
        { status: 400 },
      );
    }

    await connectDB();

    const updated = await User.findByIdAndUpdate(
      authUser.userId,
      { $set: updates },
      { new: true, runValidators: true },
    ).select("-password");

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { success: true, data: { user: updated } },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Profile PATCH]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
