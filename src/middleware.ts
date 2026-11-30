import { NextRequest, NextResponse } from "next/server";
import { verifyTokenAsync } from "@/lib/auth-edge";

const PUBLIC_PATHS = [
  "/login",
  "/register",
  "/",
  "/robots.txt",
  "/sitemap.xml",
  "/manifest.webmanifest",
];
const ADMIN_PATHS = ["/admin", "/dashboard/admin"];
const COOKIE_NAME = "kumi_token";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isStaticAsset =
    /\.(?:svg|png|jpe?g|webp|gif|ico|css|js|map|txt|xml|webmanifest)$/i.test(
      pathname,
    );

  if (isStaticAsset) {
    return NextResponse.next();
  }

  const token = req.cookies.get(COOKIE_NAME)?.value;
  const user = token ? await verifyTokenAsync(token) : null;

  // Redirect authenticated users away from auth/public routes towards dashboard
  if (
    user &&
    (pathname === "/login" || pathname === "/register" || pathname === "/")
  ) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Allow public paths and Next.js internals / API routes
  if (
    PUBLIC_PATHS.includes(pathname) ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/favicon")
  ) {
    return NextResponse.next();
  }

  // Redirect unauthenticated users to login
  if (!user) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Guard admin routes
  if (
    ADMIN_PATHS.some((p) => pathname.startsWith(p)) &&
    user.role !== "admin"
  ) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
