import { NextRequest } from "next/server";
import connectDB from "@/backend/db/mongoose";
import { User } from "@/backend/models";
import { backendEnv } from "@/backend/config/env";
import {
  apiError,
  apiSuccess,
  handleApiError,
  requireAuth,
} from "@/backend/http/api-response";

export async function POST(req: NextRequest) {
  try {
    if (!backendEnv.allowMockUpgrade) {
      return apiError(
        "Direct plan upgrade is disabled. Please complete payment via checkout or contact support.",
        403,
      );
    }

    const auth = requireAuth(req);
    if (auth.error) return auth.error;

    const { plan } = await req.json();
    if (!["pro", "premium"].includes(plan)) {
      return apiError("Invalid plan", 400);
    }

    await connectDB();
    const user = await User.findById(auth.user.userId);
    if (!user) {
      return apiError("User not found", 404);
    }

    if (user.plan === plan || (user.plan === "premium" && plan === "pro")) {
      return apiError(
        `You are already on the ${user.plan.toUpperCase()} plan`,
        400,
      );
    }

    user.plan = plan;
    await user.save();

    return apiSuccess(
      { plan },
      200,
      `Successfully upgraded to ${plan.toUpperCase()}!`,
    );
  } catch (error) {
    return handleApiError("Profile Upgrade", error);
  }
}
