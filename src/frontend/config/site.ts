/**
 * Centralized frontend public configuration (all safe NEXT_PUBLIC_* env values).
 */
export const frontendConfig = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME || "KUMI KIDS",
  supportTelegramUsername: (
    process.env.NEXT_PUBLIC_SUPPORT_TELEGRAM || "kumi_support"
  ).replace(/^@/, ""),
  appUrl:
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000",
};
