export interface SerializedAuthUser {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  plan: "free" | "pro" | "premium";
  learningFocus:
    | "vocabulary"
    | "reading"
    | "listening"
    | "grammar"
    | "speaking"
    | "none";
  avatar: string;
  coins: number;
  ownedAvatars: string[];
  seasonalClaims: string[];
  xp: number;
  level: number;
  streak: number;
  completed_tests: string[];
}

export interface UserLike {
  _id: unknown;
  name?: string;
  email?: string;
  role?: string;
  plan?: "free" | "pro" | "premium";
  learningFocus?:
    | "vocabulary"
    | "reading"
    | "listening"
    | "grammar"
    | "speaking"
    | "none";
  avatar?: string;
  coins?: number;
  ownedAvatars?: string[];
  seasonalClaims?: string[];
  xp?: number;
  level?: number;
  streak?: number;
  completed_tests?: unknown[];
}

export function serializeUser(user: UserLike): SerializedAuthUser {
  return {
    id: String(user._id),
    name: user.name ?? "",
    email: user.email ?? "",
    role: user.role === "admin" ? "admin" : "student",
    plan: user.plan ?? "free",
    learningFocus: user.learningFocus ?? "none",
    avatar: user.avatar ?? "",
    coins: user.coins ?? 0,
    ownedAvatars: user.ownedAvatars ?? ["Penguin"],
    seasonalClaims: user.seasonalClaims ?? [],
    xp: user.xp ?? 0,
    level: user.level ?? 1,
    streak: user.streak ?? 0,
    completed_tests: (user.completed_tests ?? []).map((id) => String(id)),
  };
}
