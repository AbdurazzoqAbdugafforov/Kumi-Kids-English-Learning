export const dynamic = "force-dynamic";

import { NextRequest } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import "@/backend/models/Test";
import { serializeUser } from "@/backend/auth/serialize-user";
import {
  apiError,
  apiSuccess,
  handleApiError,
  requireAuth,
} from "@/backend/http/api-response";

export async function GET(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    if (auth.error) return auth.error;

    await connectDB();

    const user = await User.findById(auth.user.userId)
      .select("-password")
      .lean();
    if (!user) {
      return apiError("User not found", 404);
    }

    return apiSuccess({ user: serializeUser(user) }, 200);
  } catch (error) {
    return handleApiError("Auth Me", error);
  }
}
