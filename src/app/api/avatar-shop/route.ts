import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { getUserFromRequest } from "@/lib/auth";
import { AVATAR_SHOP_ITEMS } from "@/lib/gamification";

function findItem(avatarId: string) {
  return AVATAR_SHOP_ITEMS.find((item) => item.id === avatarId);
}

export async function GET(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    await connectDB();

    const user = await User.findById(authUser.userId)
      .select("coins avatar ownedAvatars")
      .lean();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        shopItems: AVATAR_SHOP_ITEMS,
        user: {
          coins: user.coins ?? 0,
          avatar: user.avatar ?? "",
          ownedAvatars: user.ownedAvatars ?? ["Penguin"],
        },
      },
    });
  } catch (error) {
    console.error("[AvatarShop GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = await req.json();
    const action = body?.action as "buy" | "equip" | undefined;
    const avatarId = String(body?.avatarId ?? "").trim();

    if (!action || !avatarId) {
      return NextResponse.json(
        { success: false, message: "action and avatarId are required" },
        { status: 400 },
      );
    }

    const item = findItem(avatarId);
    if (!item) {
      return NextResponse.json(
        { success: false, message: "Avatar not found" },
        { status: 404 },
      );
    }

    await connectDB();

    const user = await User.findById(authUser.userId);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    const owned = new Set(user.ownedAvatars ?? ["Penguin"]);

    if (action === "buy") {
      if (owned.has(item.id)) {
        return NextResponse.json(
          { success: false, message: "You already own this avatar" },
          { status: 409 },
        );
      }

      const coins = user.coins ?? 0;
      if (coins < item.price) {
        return NextResponse.json(
          { success: false, message: "Not enough coins" },
          { status: 400 },
        );
      }

      user.coins = coins - item.price;
      owned.add(item.id);
      user.ownedAvatars = Array.from(owned);
      await user.save();

      return NextResponse.json({
        success: true,
        data: {
          action,
          user: {
            coins: user.coins,
            avatar: user.avatar,
            ownedAvatars: user.ownedAvatars,
          },
        },
      });
    }

    if (!owned.has(item.id)) {
      return NextResponse.json(
        { success: false, message: "Buy this avatar first" },
        { status: 400 },
      );
    }

    user.avatar = item.id;
    await user.save();

    return NextResponse.json({
      success: true,
      data: {
        action,
        user: {
          coins: user.coins,
          avatar: user.avatar,
          ownedAvatars: user.ownedAvatars,
        },
      },
    });
  } catch (error) {
    console.error("[AvatarShop POST]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
