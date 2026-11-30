/**
 * Centralized lazy environment variable accessors.
 * Never throws at module import time so Next.js static builds succeed cleanly.
 */
export const env = {
  get mongodbUri(): string {
    const value = process.env.MONGODB_URI;
    if (!value) {
      throw new Error(
        "Please define the MONGODB_URI environment variable in .env.local",
      );
    }
    return value;
  },

  get jwtSecret(): string {
    const value = process.env.JWT_SECRET;
    if (!value) {
      throw new Error(
        "Please define the JWT_SECRET environment variable in .env.local",
      );
    }
    return value;
  },

  get jwtExpiresIn(): string {
    return process.env.JWT_EXPIRES_IN || "7d";
  },

  get appUrl(): string {
    return (
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000"
    );
  },

  get isProduction(): boolean {
    return process.env.NODE_ENV === "production";
  },
};
