export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/backend/db/mongoose";
import { getUserFromRequest } from "@/backend/auth/jwt";
import SupportMessage from "@/backend/models/SupportMessage";

export async function GET(req: NextRequest) {
  try {
    const caller = getUserFromRequest(req);
    if (!caller || caller.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    const sortParam = req.nextUrl.searchParams.get("sort") ?? "unread_new";
    let sortOption: Record<string, 1 | -1> = { isRead: 1, createdAt: -1 };

    if (sortParam === "new") {
      sortOption = { createdAt: -1 };
    } else if (sortParam === "old") {
      sortOption = { createdAt: 1 };
    }

    await connectDB();
    const messages = await SupportMessage.find()
      .select(
        "userName userEmail category subject message reply repliedAt replyReadAt isRead readAt createdAt",
      )
      .sort(sortOption)
      .limit(300)
      .lean();

    return NextResponse.json({ success: true, data: { messages } });
  } catch (error) {
    console.error("[Admin Support GET]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const caller = getUserFromRequest(req);
    if (!caller || caller.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    const body = await req.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid request body" },
        { status: 400 },
      );
    }
    const id = String(body.id ?? "").trim();
    const hasIsRead = Object.prototype.hasOwnProperty.call(body, "isRead");
    const hasReply = Object.prototype.hasOwnProperty.call(body, "reply");
    const isRead = Boolean(body.isRead);
    const reply = String(body.reply ?? "").trim();

    if (!id || !mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Valid message id is required" },
        { status: 400 },
      );
    }

    if (!hasIsRead && !hasReply) {
      return NextResponse.json(
        { success: false, message: "No update action provided" },
        { status: 400 },
      );
    }

    if (hasReply && reply.length > 3000) {
      return NextResponse.json(
        { success: false, message: "Reply 3000 belgidan oshmasligi kerak" },
        { status: 400 },
      );
    }

    await connectDB();

    const update: Record<string, unknown> = {};

    if (hasIsRead) {
      if (isRead) {
        update.$set = {
          ...(update.$set as Record<string, unknown>),
          isRead: true,
          readAt: new Date(),
        };
      } else {
        update.$set = {
          ...(update.$set as Record<string, unknown>),
          isRead: false,
        };
        update.$unset = {
          ...((update.$unset as Record<string, unknown>) ?? {}),
          readAt: 1,
        };
      }
    }

    if (hasReply) {
      if (reply.length) {
        update.$set = {
          ...(update.$set as Record<string, unknown>),
          reply,
          repliedAt: new Date(),
        };
        update.$unset = {
          ...((update.$unset as Record<string, unknown>) ?? {}),
          replyReadAt: 1,
        };
      } else {
        update.$unset = {
          ...((update.$unset as Record<string, unknown>) ?? {}),
          reply: 1,
          repliedAt: 1,
          replyReadAt: 1,
        };
      }
    }

    const updated = await SupportMessage.findByIdAndUpdate(id, update, {
      new: true,
    })
      .select("_id isRead readAt reply repliedAt replyReadAt")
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
    console.error("[Admin Support PATCH]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
