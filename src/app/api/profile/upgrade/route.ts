import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function POST(req: NextRequest) {
  try {
    const { plan } = await req.json();
    const payload = getUserFromRequest(req);
    if (!payload) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (!["pro", "premium"].includes(plan)) {
      return NextResponse.json({ message: "Invalid plan" }, { status: 400 });
    }

    await connectDB();
    const user = await User.findById(payload.userId);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    if (user.plan === plan || (user.plan === "premium" && plan === "pro")) {
      return NextResponse.json(
        { message: `You are already on the ${user.plan.toUpperCase()} plan` },
        { status: 400 },
      );
    }

    // Mock logic: directly upgrade
    user.plan = plan;
    await user.save();

    return NextResponse.json({
      success: true,
      message: `Successfully upgraded to ${plan.toUpperCase()}!`,
    });
  } catch (error: any) {
    console.error("[Profile Upgrade]", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
