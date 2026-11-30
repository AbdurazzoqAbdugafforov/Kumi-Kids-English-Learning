import { NextRequest } from "next/server";
import connectDB from "@/backend/db/mongoose";
import User from "@/backend/models/User";
import { hashPassword, signToken, attachAuthCookie } from "@/backend/auth/jwt";
import { registerSchema } from "@/shared/validations/schemas";
import { avatarUrl } from "@/shared/constants/avatar";
import { serializeUser } from "@/backend/auth/serialize-user";
import {
  apiError,
  apiSuccess,
  handleApiError,
} from "@/backend/http/api-response";
import { isAllowedEmail, ALLOWED_EMAIL_DOMAIN } from "@/shared/constants/auth";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(parsed.error.errors[0].message, 400);
    }

    const { name, email, password } = parsed.data;
    const normalizedEmail = email.trim().toLowerCase();

    if (!isAllowedEmail(normalizedEmail)) {
      return apiError(
        ALLOWED_EMAIL_DOMAIN === "@gmail.com"
          ? "Only Gmail addresses are allowed"
          : `Email must end with ${ALLOWED_EMAIL_DOMAIN}`,
        400,
      );
    }

    const existing = await User.findOne({ email: normalizedEmail }).lean();
    if (existing) {
      return apiError("Email already in use", 409);
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "student",
      avatar: avatarUrl("Penguin"),
      coins: 0,
      streak: 1,
      lastActiveDate: new Date(),
    });

    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const response = apiSuccess({ user: serializeUser(user) }, 201);
    attachAuthCookie(response, token);
    return response;
  } catch (error) {
    return handleApiError("Auth Register", error);
  }
}
