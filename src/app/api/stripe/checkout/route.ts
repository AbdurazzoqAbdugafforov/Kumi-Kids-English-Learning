import { NextRequest, NextResponse } from "next/server";
import { getStripeClient } from "@/backend/stripe/client";
import { getUserFromRequest } from "@/backend/auth/jwt";
import { getSiteUrl } from "@/shared/utils/seo";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";

const proPriceId = process.env.STRIPE_PRO_PRICE_ID;
const premiumPriceId = process.env.STRIPE_PREMIUM_PRICE_ID;

export async function POST(req: NextRequest) {
  try {
    if (!proPriceId || !premiumPriceId) {
      return NextResponse.json(
        { message: "Stripe is not configured" },
        { status: 503 },
      );
    }

    const stripe = getStripeClient();

    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { plan } = await req.json();
    if (!["pro", "premium"].includes(plan)) {
      return NextResponse.json({ message: "Invalid plan" }, { status: 400 });
    }

    await connectDB();
    const user = await User.findById(authUser.userId).select("email plan");
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const priceId = plan === "pro" ? proPriceId : premiumPriceId;
    const returnUrl = `${getSiteUrl().origin}/profile`;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",
      customer_email: user.email,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${returnUrl}?stripe_success=true`,
      cancel_url: `${returnUrl}?stripe_cancel=true`,
      metadata: {
        userId: user._id.toString(),
        plan: plan,
      },
    });

    return NextResponse.json({ sessionId: session.id });
  } catch (error: any) {
    console.error("[Stripe Checkout]", error);
    return NextResponse.json(
      { message: "Stripe checkout failed" },
      { status: 500 },
    );
  }
}
