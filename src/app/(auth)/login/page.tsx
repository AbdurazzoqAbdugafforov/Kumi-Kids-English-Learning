"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, BookOpen, Sparkles } from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";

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

      <div className="mt-4 rounded-2xl border border-kumi-green/30 bg-kumi-green/10 px-3 py-2">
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
