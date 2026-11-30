export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";
import { getUserFromRequest } from "@/backend/auth/jwt";
import AvatarShopPromo from "@/backend/models/AvatarShopPromo";
import { AVATAR_SHOP_ITEMS } from "@/shared/constants/gamification";

const PROMO_KEY = "default";

function toLocalDateInput(value?: Date | string | null) {
  if (!value) return "";
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export async function GET(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser || authUser.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    await connectDB();
    const promo = await AvatarShopPromo.findOne({ key: PROMO_KEY }).lean();

    return NextResponse.json({
      success: true,
      data: {
        items: AVATAR_SHOP_ITEMS,
        promo: promo
          ? {
              featuredId: promo.featuredId,
              discountPercent: promo.discountPercent,
              endsAt: toLocalDateInput(promo.endsAt),
              isActive: promo.isActive,
            }
          : null,
      },
    });
  } catch (error) {
    console.error("[Admin AvatarShop GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser || authUser.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    const body = await req.json();
    const featuredId = String(body?.featuredId ?? "").trim();
    const discountPercent = Number(body?.discountPercent ?? 0);
    const endsAtRaw = body?.endsAt;
    const isActive = Boolean(body?.isActive);

    if (!featuredId || !AVATAR_SHOP_ITEMS.some((a) => a.id === featuredId)) {
      return NextResponse.json(
        { success: false, message: "Valid featuredId is required" },
        { status: 400 },
      );
    }

    if (
      Number.isNaN(discountPercent) ||
      discountPercent < 0 ||
      discountPercent > 95
    ) {
      return NextResponse.json(
        { success: false, message: "discountPercent must be between 0 and 95" },
        { status: 400 },
      );
    }

    const endsAt = endsAtRaw ? new Date(String(endsAtRaw)) : null;
    if (isActive && (!endsAt || Number.isNaN(endsAt.getTime()))) {
      return NextResponse.json(
        { success: false, message: "endsAt is required when active" },
        { status: 400 },
      );
    }

    await connectDB();
    const promo = await AvatarShopPromo.findOneAndUpdate(
      { key: PROMO_KEY },
      {
        key: PROMO_KEY,
        featuredId,
        discountPercent,
        endsAt: endsAt ?? new Date(),
        isActive,
      },
      { new: true, upsert: true, runValidators: true },
    ).lean();

    return NextResponse.json({
      success: true,
      data: {
        promo: promo
          ? {
              featuredId: promo.featuredId,
              discountPercent: promo.discountPercent,
              endsAt: toLocalDateInput(promo.endsAt),
              isActive: promo.isActive,
            }
          : null,
      },
    });
  } catch (error) {
    console.error("[Admin AvatarShop PUT]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
