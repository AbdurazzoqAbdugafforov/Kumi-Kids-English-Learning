import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import AvatarShopPromo from "@/models/AvatarShopPromo";
import { getUserFromRequest } from "@/lib/auth";
import { AVATAR_SHOP_ITEMS, FEATURED_AVATAR } from "@/lib/gamification";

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

      // Apply featured discount if applicable
      const now = new Date();
      let finalPrice = item.price;
      const promo = await getActivePromo();
      const source = promo
        ? {
            id: promo.featuredId,
            discountPercent: promo.discountPercent,
            endsAt: promo.endsAt,
          }
        : FEATURED_AVATAR;
      if (source && source.id === item.id && new Date(source.endsAt) > now) {
        const discounted = Math.max(
          0,
          Math.round((item.price * (100 - source.discountPercent)) / 100),
        );
        // Find the closest allowed price to the discounted value
        const allowedPrices = AVATAR_SHOP_ITEMS.map((a) => a.price);
        const closestPrice = allowedPrices.reduce(
          (prev, curr) =>
            Math.abs(curr - discounted) < Math.abs(prev - discounted)
              ? curr
              : prev,
          allowedPrices[0],
        );
        finalPrice = closestPrice as typeof item.price;
      }

      const coins = user.coins ?? 0;
      if (coins < finalPrice) {
        return NextResponse.json(
          { success: false, message: "Not enough Kumi Dollar" },
          { status: 400 },
        );
      }

      user.coins = coins - finalPrice;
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
