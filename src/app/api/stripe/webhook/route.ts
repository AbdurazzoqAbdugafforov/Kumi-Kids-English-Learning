import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { getStripeClient } from "@/lib/stripe";
import connectDB from "@/lib/db";
import User from "@/models/User";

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
  const signature = headers().get("stripe-signature") as string;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    return NextResponse.json(
      { message: `Webhook Error: ${err.message}` },
      { status: 400 },
    );
  }

  const session = event.data.object as Stripe.Checkout.Session;
  const { userId, plan } = session.metadata || {};

  if (event.type === "checkout.session.completed") {
    if (!userId || !plan) {
      return NextResponse.json(
        { message: "Webhook Error: Missing metadata" },
        { status: 400 },
      );
    }

    await connectDB();
    await User.findByIdAndUpdate(userId, { $set: { plan: plan } });
  }

  return NextResponse.json({ received: true });
}
