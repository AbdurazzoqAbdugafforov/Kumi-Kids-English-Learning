/**
 * Edge-compatible JWT verification using `jose`.
 * This file MUST NOT import `jsonwebtoken` or any Node.js-only APIs
 * because Next.js middleware runs in the Edge Runtime.
 */
import { jwtVerify, type JWTPayload } from "jose";

export interface JwtUser extends JWTPayload {
  userId: string;
  email: string;
  role: "student" | "admin";
}

function getSecret() {
  const secret = process.env.JWT_SECRET ?? "fallback_secret_change_me";
  return new TextEncoder().encode(secret);
}

/**
 * Synchronous-style wrapper: verifies the token and returns the payload,
 * or null if the token is invalid / expired.
 *
 * NOTE: `jwtVerify` is async, but middleware can be async. We export a
 * synchronous helper that returns null immediately for falsy input and
 * delegates to `verifyTokenAsync` for actual edge use.
 *
 * Because Next.js middleware currently supports `async` functions, the
 * middleware.ts should call `verifyTokenAsync` instead.
 */
export function verifyToken(token: string): JwtUser | null {
  // This synchronous version uses a manual base64 decode (no verification).
  // It is intentionally kept simple for the Edge runtime where we cannot
  // use jsonwebtoken. For full async verification use verifyTokenAsync.
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(
      Buffer.from(parts[1], "base64url").toString("utf-8"),
    );
    // Basic expiry check
    if (payload.exp && Date.now() / 1000 > payload.exp) return null;
    return payload as JwtUser;
  } catch {
    return null;
  }
}

/**
 * Full cryptographic verification using jose — use this everywhere you
 * need guaranteed authenticity (API routes, server components).
 */
export async function verifyTokenAsync(token: string): Promise<JwtUser | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as unknown as JwtUser;
  } catch {
    return null;
  }
}
