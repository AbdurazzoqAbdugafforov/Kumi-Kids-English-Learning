export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/backend/db/mongoose";
import { getUserFromRequest } from "@/backend/auth/jwt";
import User from "@/backend/models/User";
import SupportMessage from "@/backend/models/SupportMessage";

const ALLOWED_CATEGORIES = ["problem", "news", "info"] as const;
type SupportCategory = (typeof ALLOWED_CATEGORIES)[number];

export async function GET(req: NextRequest) {
  try {
    const caller = getUserFromRequest(req);
    if (!caller) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 },
      );
    }

    await connectDB();
    const messages = await SupportMessage.find({ userId: caller.userId })
      .select(
        "category subject message reply repliedAt replyReadAt isRead readAt createdAt",
      )
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return NextResponse.json({ success: true, data: { messages } });
  } catch (error) {
    console.error("[Support GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const caller = getUserFromRequest(req);
    if (!caller) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 },
      );
    }

    const body = await req.json();
    const categoryRaw = String(body?.category ?? "problem").trim();
    const category: SupportCategory = ALLOWED_CATEGORIES.includes(
      categoryRaw as SupportCategory,
    )
      ? (categoryRaw as SupportCategory)
      : "problem";
    const subject = String(body?.subject ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (subject.length < 3 || subject.length > 120) {
      return NextResponse.json(
        {
          success: false,
          message: "Subject 3 dan 120 ta belgigacha bo'lishi kerak",
        },
        { status: 400 },
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        {
          success: false,
          message: "Xabar 10 dan 3000 ta belgigacha bo'lishi kerak",
        },
        { status: 400 },
      );
    }

    await connectDB();

    const author = await User.findById(caller.userId)
      .select("name email")
      .lean<{ name?: string; email?: string } | null>();

    const created = await SupportMessage.create({
      userId: caller.userId,
      userName: String(author?.name ?? "User"),
      userEmail: String(author?.email ?? caller.email),
      category,
      subject,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Xabaringiz yuborildi",
        data: {
          support: {
            id: created._id,
            category: created.category,
            subject: created.subject,
            isRead: created.isRead,
            createdAt: created.createdAt,
          },
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[Support POST]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const caller = getUserFromRequest(req);
    if (!caller) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 },
      );
    }

    const body = await req.json();
    const id = String(body?.id ?? "").trim();
    const markReplyRead = Boolean(body?.markReplyRead ?? true);

    if (!id || !mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Valid message id is required" },
        { status: 400 },
      );
    }

    await connectDB();

    const update = markReplyRead
      ? { $set: { replyReadAt: new Date() } }
      : { $unset: { replyReadAt: 1 } };

    const updated = await SupportMessage.findOneAndUpdate(
      { _id: id, userId: caller.userId },
      update,
      { new: true },
    )
      .select("_id replyReadAt reply repliedAt")
      .lean();

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Message not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Updated",
      data: { message: updated },
    });
  } catch (error) {
    console.error("[Support PATCH]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
