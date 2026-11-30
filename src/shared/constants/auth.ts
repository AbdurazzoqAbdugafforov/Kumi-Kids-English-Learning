export const COOKIE_NAME = "kumi_token";
export const OAUTH_STATE_COOKIE = "kumi_oauth_state";
export const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

/**
 * Configurable email domain restriction.
 * Set NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN="*" to allow all valid emails,
 * or "@gmail.com" (default) to restrict to Gmail addresses.
 */
export const ALLOWED_EMAIL_DOMAIN = (
  process.env.NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN || "@gmail.com"
).trim();

export function isAllowedEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  if (!ALLOWED_EMAIL_DOMAIN || ALLOWED_EMAIL_DOMAIN === "*") return true;
  return normalized.endsWith(ALLOWED_EMAIL_DOMAIN.toLowerCase());
}
