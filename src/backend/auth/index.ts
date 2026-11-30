export { verifyEdgeToken, type EdgeJwtUser } from "@/core/auth/edge-jwt";
export {
  serializeUser,
  type SerializedAuthUser,
  type UserLike,
} from "@/core/auth/serialize-user";
export { computeUpdatedStreak } from "@/core/auth/streak";
export {
  COOKIE_NAME,
  hashPassword,
  comparePassword,
  signToken,
  verifyToken,
  setAuthCookie,
  attachAuthCookie,
  clearAuthCookie,
  getCurrentUser,
  getUserFromRequest,
  type JWTPayload,
} from "@/lib/auth";
