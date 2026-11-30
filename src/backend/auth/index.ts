export { verifyEdgeToken, type EdgeJwtUser } from "@/backend/auth/edge-jwt";
export {
  serializeUser,
  type SerializedAuthUser,
  type UserLike,
} from "@/backend/auth/serialize-user";
export { computeUpdatedStreak } from "@/backend/auth/streak";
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
} from "@/backend/auth/jwt";
