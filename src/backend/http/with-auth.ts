import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest, JWTPayload } from "@/backend/auth/jwt";

type RouteHandler = (
  req: NextRequest,
  context: { params: Record<string, string>; user: JWTPayload },
) => Promise<NextResponse> | NextResponse;

type Role = "student" | "admin";

/**
 * Higher-order function that wraps a route handler with JWT authentication.
 * Optionally restrict to specific roles.
 */
export function withAuth(handler: RouteHandler, requiredRoles?: Role[]) {
  return async (
    req: NextRequest,
    context: { params: Record<string, string> },
  ) => {
    const user = getUserFromRequest(req);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized — please log in" },
        { status: 401 },
      );
    }

    if (requiredRoles && !requiredRoles.includes(user.role)) {
      return NextResponse.json(
        { success: false, message: "Forbidden — insufficient permissions" },
        { status: 403 },
      );
    }

    return handler(req, { ...context, user });
  };
}

/**
 * Unified JSON success response.
 */
export function successResponse<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ success: true, data }, { status });
}

/**
 * Unified JSON error response.
 */
export function errorResponse(message: string, status = 400): NextResponse {
  return NextResponse.json({ success: false, message }, { status });
}
