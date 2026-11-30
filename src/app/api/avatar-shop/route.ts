export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import AvatarShopPromo from "@/backend/models/AvatarShopPromo";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { AVATAR_SHOP_ITEMS, FEATURED_AVATAR } from "@/shared/constants/gamification";

function findItem(avatarId: string) {
  return AVATAR_SHOP_ITEMS.find((item) => item.id === avatarId);
}

async function getActivePromo() {
  const now = new Date();
  const promo = await AvatarShopPromo.findOne({ key: "default" }).lean();
  if (!promo || !promo.isActive) return null;
  const ends = new Date(promo.endsAt);
  if (Number.isNaN(ends.getTime()) || ends <= now) return null;
  return promo;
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
      .select("coins avatar ownedAvatars plan")
      .lean();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 },
      );
    }

    let ownedAvatars = user.ownedAvatars ?? ["Penguin"];
    if (user.plan === "premium" || user.plan === "pro") {
      ownedAvatars = Array.from(
        new Set([...ownedAvatars, ...AVATAR_SHOP_ITEMS.map((a) => a.id)]),
      );
    }

    // Compute featured info (only active if before endsAt)
    const now = new Date();
    let featured = null;
    try {
      const promo = await getActivePromo();
      const source = promo
        ? {
            id: promo.featuredId,
            discountPercent: promo.discountPercent,
            endsAt: promo.endsAt,
          }
        : FEATURED_AVATAR;
      const ends = new Date(source.endsAt);
      if (now < ends) {
        const featuredItem = findItem(source.id);
        if (featuredItem) {
          const discounted = Math.max(
            0,
            Math.round(
              (featuredItem.price * (100 - source.discountPercent)) / 100,
            ),
          );
          featured = {
            id: source.id,
            name: featuredItem.name,
            originalPrice: featuredItem.price,
            discountedPrice: discounted,
            discountPercent: source.discountPercent,
            endsAt: ends.toISOString(),
          };
        }
      }
    } catch (e) {
      featured = null;
    }

    return NextResponse.json({
      success: true,
      data: {
        shopItems: AVATAR_SHOP_ITEMS,
        featured,
        user: {
          coins: user.coins ?? 0,
          avatar: user.avatar ?? "",
          ownedAvatars: ownedAvatars,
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
    const action = body?.action;
    const avatarId = String(body?.avatarId ?? "").trim();

    if ((action !== "buy" && action !== "equip") || !avatarId) {
      return NextResponse.json(
        { success: false, message: "Valid action ('buy' | 'equip') and avatarId are required" },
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

    const hasAllByPlan = user.plan === "premium" || user.plan === "pro";
    const computeEffectiveOwned = (dbOwned?: string[]) => {
      const base = dbOwned ?? ["Penguin"];
      return hasAllByPlan
        ? Array.from(new Set([...base, ...AVATAR_SHOP_ITEMS.map((a) => a.id)]))
        : base;
    };

    const owned = new Set(computeEffectiveOwned(user.ownedAvatars));

    if (action === "buy") {
      if (owned.has(item.id)) {
        return NextResponse.json(
          { success: false, message: "You already own this avatar" },
          { status: 409 },
        );
      }

      // Apply featured discount if applicable (matches GET calculation)
      const now = new Date();
      let finalPrice: number = item.price;
      const promo = await getActivePromo();
      const source = promo
        ? {
            id: promo.featuredId,
            discountPercent: promo.discountPercent,
            endsAt: promo.endsAt,
          }
        : FEATURED_AVATAR;
      if (source && source.id === item.id && new Date(source.endsAt) > now) {
        finalPrice = Math.max(
          0,
          Math.round((item.price * (100 - source.discountPercent)) / 100),
        );
      }

      const updatedUser = await User.findOneAndUpdate(
        {
          _id: authUser.userId,
          coins: { $gte: finalPrice },
          ownedAvatars: { $ne: item.id },
        },
        {
          $inc: { coins: -finalPrice },
          $addToSet: { ownedAvatars: item.id },
        },
        { new: true },
      );

      if (!updatedUser) {
        return NextResponse.json(
          { success: false, message: "Not enough Kumi Dollar or already owned" },
          { status: 400 },
        );
      }

      return NextResponse.json({
        success: true,
        data: {
          action,
          user: {
            coins: updatedUser.coins,
            avatar: updatedUser.avatar,
            ownedAvatars: computeEffectiveOwned(updatedUser.ownedAvatars),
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
          ownedAvatars: computeEffectiveOwned(user.ownedAvatars),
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
