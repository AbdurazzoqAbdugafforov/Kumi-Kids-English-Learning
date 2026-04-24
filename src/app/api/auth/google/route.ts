import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const baseUrl = req.nextUrl.origin;
  const redirectUri = `${baseUrl}/api/auth/google/callback`;

  if (!clientId) {
    // Agar GOOGLE_CLIENT_ID muhit o'zgaruvchisida bo'lmasa xato bilan qaytaradi
    return NextResponse.redirect(
      new URL("/login?error=Configure_GOOGLE_CLIENT_ID", baseUrl),
    );
  }

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=email profile&prompt=select_account consent`;
  return NextResponse.redirect(authUrl);
}
