import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { FREE_AVATAR_SEEDS, normalizeAvatarValue } from "@/shared/constants/avatar";
import { AVATAR_SHOP_ITEMS } from "@/shared/constants/gamification";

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
      name?: unknown;
      avatar?: unknown;
      learningFocus?: unknown;
    };

    const updates: Record<string, string> = {};

    if (name !== undefined) {
      if (typeof name !== "string") {
        return NextResponse.json(
          { success: false, message: "Name must be a string" },
          { status: 400 },
        );
      }
      const trimmed = name.trim();
      if (trimmed.length < 2 || trimmed.length > 50) {
        return NextResponse.json(
          { success: false, message: "Name must be 2–50 characters" },
          { status: 400 },
        );
      }
      updates.name = trimmed;
    }

    await connectDB();

    if (avatar !== undefined) {
      if (typeof avatar !== "string") {
        return NextResponse.json(
          { success: false, message: "Avatar must be a string" },
          { status: 400 },
        );
      }
      const normalized = normalizeAvatarValue(avatar);
      const currentUser = await User.findById(authUser.userId)
        .select("ownedAvatars plan")
        .lean();
      if (!currentUser) {
        return NextResponse.json(
          { success: false, message: "User not found" },
          { status: 404 },
        );
      }

      const allowed = new Set<string>([
        ...FREE_AVATAR_SEEDS,
        ...(currentUser.ownedAvatars ?? []),
      ]);
      if (currentUser.plan === "pro" || currentUser.plan === "premium") {
        for (const item of AVATAR_SHOP_ITEMS) allowed.add(item.id);
      }

      if (!normalized || !allowed.has(normalized)) {
        return NextResponse.json(
          { success: false, message: "Avatar is not unlocked" },
          { status: 403 },
        );
      }
      updates.avatar = normalized;
    }

    if (learningFocus !== undefined) {
      if (
        typeof learningFocus === "string" &&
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
