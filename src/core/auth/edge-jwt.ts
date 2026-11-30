/**
 * Edge-compatible HS256 JWT verification using the Web Crypto API (`crypto.subtle`).
 * Zero external dependencies — eliminates Node.js API warnings in Next.js Edge Middleware.
 */
export interface EdgeJwtUser {
  userId: string;
  email: string;
  role: "student" | "admin";
  iat?: number;
  exp?: number;
}

function base64UrlToUint8Array(base64Url: string): Uint8Array {
  const padded = base64Url
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(base64Url.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function verifyEdgeToken(
  token: string,
): Promise<EdgeJwtUser | null> {
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) return null;

    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const [encodedHeader, encodedPayload, encodedSignature] = parts;
    const headerJson = new TextDecoder().decode(
      base64UrlToUint8Array(encodedHeader),
    );
    const header = JSON.parse(headerJson) as { alg?: string };
    if (header.alg !== "HS256") return null;

    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );

    const data = new TextEncoder().encode(`${encodedHeader}.${encodedPayload}`);
    const signature = base64UrlToUint8Array(encodedSignature);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      signature.buffer as ArrayBuffer,
      data,
    );
    if (!valid) return null;

    const payloadJson = new TextDecoder().decode(
      base64UrlToUint8Array(encodedPayload),
    );
    const payload = JSON.parse(payloadJson) as EdgeJwtUser;

    if (payload.exp && Date.now() / 1000 > payload.exp) {
      return null;
    }

    if (!payload.userId || !payload.email || !payload.role) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
