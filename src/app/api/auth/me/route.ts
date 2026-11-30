import { NextRequest } from "next/server";
import connectDB from "@/core/db/mongoose";
import User from "@/models/User";
import "@/models/Test";
import { serializeUser } from "@/core/auth/serialize-user";
import {
  apiError,
  apiSuccess,
  handleApiError,
  requireAuth,
} from "@/core/http/api-response";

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
