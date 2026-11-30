import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { getStripeClient } from "@/backend/stripe/client";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: NextRequest) {
  if (!webhookSecret) {
    return NextResponse.json(
      { message: "Stripe webhook is not configured" },
      { status: 503 },
    );
  }

  const stripe = getStripeClient();
  const body = await req.text();
  const signature = headers().get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { message: "Webhook Error: Missing stripe-signature header" },
      { status: 400 },
    );
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    return NextResponse.json(
      { message: `Webhook Error: ${err.message}` },
      { status: 400 },
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const { userId, plan } = session.metadata || {};

    if (!userId || !plan || !["pro", "premium"].includes(plan)) {
      return NextResponse.json(
        { message: "Webhook Error: Invalid or missing metadata" },
        { status: 400 },
      );
    }

    if (session.payment_status && session.payment_status !== "paid") {
      return NextResponse.json({ received: true });
    }

    try {
      await connectDB();
      await User.findByIdAndUpdate(
        userId,
        { $set: { plan } },
        { runValidators: true },
      );
    } catch (error) {
      console.error("[Stripe Webhook DB Error]", error);
      return NextResponse.json(
        { message: "Webhook Error: Failed to update user plan" },
        { status: 500 },
      );
    }
  }

  return NextResponse.json({ received: true });
}
