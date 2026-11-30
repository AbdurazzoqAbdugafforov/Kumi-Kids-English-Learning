"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, BookOpen, Sparkles } from "lucide-react";
import { useAuth } from "@/frontend/components/providers/AuthProvider";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiCard } from "@/frontend/components/ui/KumiCard";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KumiCard
      padding="lg"
      className="shadow-kumi-lg border-2 border-black/5 bg-white/95 backdrop-blur-sm"
    >
      {/* Brand */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-kumi-yellow border-b-4 border-kumi-yellow-dark shadow-kumi mb-4">
          <BookOpen className="w-8 h-8 text-kumi-text" />
        </div>
        <div className="mb-2">
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold bg-kumi-blue/15 text-kumi-blue-dark border border-kumi-blue/30">
            <Sparkles className="w-3.5 h-3.5" />
            Kids Friendly Learning
          </span>
        </div>
        <h1 className="text-3xl font-black text-kumi-text">Welcome Back!</h1>
        <p className="text-kumi-muted font-semibold mt-1">
          Log in to continue your adventure 🚀
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-extrabold text-kumi-text mb-1.5"
          >
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-kumi-muted" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-black/10 bg-white font-semibold text-kumi-text placeholder:text-kumi-muted/60 focus:border-kumi-yellow focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-extrabold text-kumi-text mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-kumi-muted" />
            <input
              id="password"
              type={showPw ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-12 py-3 rounded-2xl border-2 border-black/10 bg-white font-semibold text-kumi-text placeholder:text-kumi-muted/60 focus:border-kumi-yellow focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-kumi-muted hover:text-kumi-text"
            >
              {showPw ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-kumi-coral/10 border-2 border-kumi-coral rounded-2xl p-3 text-kumi-coral font-bold text-sm text-center">
            {error}
          </div>
        )}

        {/* Submit */}
        <KumiButton type="submit" fullWidth size="lg" loading={loading}>
          Log In
        </KumiButton>
      </form>

      <div className="relative my-6 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-black/10"></div>
        </div>
        <div className="relative bg-white px-4 text-sm font-extrabold text-kumi-muted uppercase tracking-wider">
          Or Continue With
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          window.location.href = "/api/auth/google";
        }}
        className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border-2 border-black/10 rounded-2xl shadow-sm hover:bg-gray-50 active:translate-y-1 transition-all font-extrabold text-kumi-text"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        Log in with Google
      </button>

      <div className="mt-6 rounded-2xl border border-kumi-green/30 bg-kumi-green/10 px-3 py-2">
        <p className="text-xs font-bold text-kumi-green-dark text-center">
          Every lesson is short, simple and fun ✨
        </p>
      </div>

      <p className="text-center mt-6 text-kumi-muted font-semibold">
        No account yet?{" "}
        <Link
          href="/register"
          className="text-kumi-blue font-extrabold hover:underline"
        >
          Sign Up Free!
        </Link>
      </p>
    </KumiCard>
  );
}
