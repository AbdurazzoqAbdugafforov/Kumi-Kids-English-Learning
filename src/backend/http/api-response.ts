import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest, type JWTPayload } from "@/backend/auth/jwt";

export function apiSuccess<T>(data: T, status = 200, message?: string) {
  return NextResponse.json(
    message ? { success: true, message, data } : { success: true, data },
    { status },
  );
}

export function apiError(message: string, status = 400) {
  return NextResponse.json({ success: false, message }, { status });
}

export function requireAuth(
  req: NextRequest,
): { user: JWTPayload; error?: never } | { user?: never; error: NextResponse } {
  const user = getUserFromRequest(req);
  if (!user) {
    return { error: apiError("Unauthorized — please log in", 401) };
  }
  return { user };
}

export function requireAdmin(
  req: NextRequest,
): { user: JWTPayload; error?: never } | { user?: never; error: NextResponse } {
  const auth = requireAuth(req);
  if (auth.error) return auth;
  if (auth.user.role !== "admin") {
    return { error: apiError("Forbidden — admin access required", 403) };
  }
  return { user: auth.user };
}

export function handleApiError(context: string, error: unknown): NextResponse {
  console.error(`[${context}]`, error);
  const err = error as { code?: number; name?: string; message?: string };

  if (err?.code === 11000) {
    return apiError("Duplicate record already exists", 409);
  }
  if (err?.message?.includes("MONGODB_URI")) {
    return apiError(
      "Server database configuration is missing (MONGODB_URI)",
      500,
    );
  }
  if (err?.message?.includes("JWT_SECRET")) {
    return apiError("Server auth configuration is missing (JWT_SECRET)", 500);
  }
  if (
    err?.name === "MongooseServerSelectionError" ||
    err?.name === "MongoNetworkError" ||
    err?.name === "MongoServerError"
  ) {
    return apiError(
      "Database connection failed. Check MONGODB_URI and MongoDB Atlas Network Access.",
      500,
    );
  }
  if (err?.name === "ValidationError") {
    return apiError(err.message || "Validation failed", 400);
  }

  return apiError("Internal server error", 500);
}
