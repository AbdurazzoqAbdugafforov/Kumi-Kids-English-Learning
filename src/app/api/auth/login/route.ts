import { NextRequest } from "next/server";
import connectDB from "@/core/db/mongoose";
import User from "@/models/User";
import { comparePassword, signToken, attachAuthCookie } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";
import { computeUpdatedStreak } from "@/core/auth/streak";
import { serializeUser } from "@/core/auth/serialize-user";
import {
  apiError,
  apiSuccess,
  handleApiError,
} from "@/core/http/api-response";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(parsed.error.errors[0].message, 400);
    }

    const { email, password } = parsed.data;
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return apiError("Invalid email or password", 401);
    }

    const valid = await comparePassword(password, user.password);
    if (!valid) {
      return apiError("Invalid email or password", 401);
    }

    user.streak = computeUpdatedStreak(user.streak, user.lastActiveDate);
    user.lastActiveDate = new Date();
    await user.save();

    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const response = apiSuccess({ user: serializeUser(user) }, 200);
    attachAuthCookie(response, token);
    return response;
  } catch (error) {
    return handleApiError("Auth Login", error);
  }
}
