"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  plan?: "free" | "pro" | "premium";
  learningFocus?:
    | "vocabulary"
    | "reading"
    | "listening"
    | "grammar"
    | "speaking"
    | "none";
  avatar: string;
  coins?: number;
  ownedAvatars?: string[];
  seasonalClaims?: string[];
  xp: number;
  level: number;
  streak: number;
  completed_tests?: string[];
}

type RawAuthUser = Partial<AuthUser> & { _id?: string; id?: string };

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

// ─── Context ──────────────────────────────────────────────────────────────────
const AuthContext = createContext<AuthContextValue | null>(null);

function normalizeAuthUser(payload: RawAuthUser | null): AuthUser | null {
  if (!payload) return null;
  const normalizedUser: AuthUser = {
    id: String(payload.id ?? payload._id ?? ""),
    name: String(payload.name ?? ""),
    email: String(payload.email ?? ""),
    role: payload.role === "admin" ? "admin" : "student",
    plan: (payload.plan as "free" | "pro" | "premium" | undefined) ?? "free",
    learningFocus: (payload.learningFocus as AuthUser["learningFocus"]) ?? "none",
    avatar: String(payload.avatar ?? ""),
    coins: Number(payload.coins ?? 0),
    ownedAvatars: payload.ownedAvatars ?? [],
    seasonalClaims: payload.seasonalClaims ?? [],
    xp: Number(payload.xp ?? 0),
    level: Number(payload.level ?? 1),
    streak: Number(payload.streak ?? 0),
    completed_tests: payload.completed_tests ?? [],
  };
  return normalizedUser.id ? normalizedUser : null;
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const json = await res.json();
        const payload = (json.data?.user ?? null) as RawAuthUser | null;
        setUser(normalizeAuthUser(payload));
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Login failed");

      setUser(normalizeAuthUser((json.data?.user ?? null) as RawAuthUser | null));
      router.push("/dashboard");
    },
    [router],
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Registration failed");

      setUser(normalizeAuthUser((json.data?.user ?? null) as RawAuthUser | null));
      router.push("/dashboard");
    },
    [router],
  );

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
  }, [router]);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, refresh }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ──────────────────────────────────────────────────────────────────────
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

export type { AuthUser };
