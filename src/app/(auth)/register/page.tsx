"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";

export default function RegisterPage() {
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPw) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Registration failed");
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
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-white border-2 border-black/10 shadow-kumi mb-4">
          <Image
            src="/kumi-kids-children.svg"
            alt="KUMI KIDS children"
            width={52}
            height={52}
            className="h-12 w-12"
            unoptimized
          />
        </div>
        <h1 className="text-3xl font-black text-kumi-text">Join KUMI KIDS!</h1>
        <p className="text-kumi-muted font-semibold mt-1">
          Create your free account and start learning 🌟
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-extrabold text-kumi-text mb-1.5"
          >
            Your Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-kumi-muted" />
            <input
              id="name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex"
              className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-black/10 bg-white font-semibold text-kumi-text placeholder:text-kumi-muted/60 focus:border-kumi-yellow focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="reg-email"
            className="block text-sm font-extrabold text-kumi-text mb-1.5"
          >
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-kumi-muted" />
            <input
              id="reg-email"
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
            htmlFor="reg-password"
            className="block text-sm font-extrabold text-kumi-text mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-kumi-muted" />
            <input
              id="reg-password"
              type={showPw ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters"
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
          <p className="text-xs font-bold text-kumi-muted mt-1">
            Use at least 8 characters
          </p>
        </div>

        {/* Confirm Password */}
        <div>
          <label
            htmlFor="confirm-pw"
            className="block text-sm font-extrabold text-kumi-text mb-1.5"
          >
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-kumi-muted" />
            <input
              id="confirm-pw"
              type={showPw ? "text" : "password"}
              autoComplete="new-password"
              required
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              placeholder="Repeat password"
              className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-black/10 bg-white font-semibold text-kumi-text placeholder:text-kumi-muted/60 focus:border-kumi-yellow focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-kumi-coral/10 border-2 border-kumi-coral rounded-2xl p-3 text-kumi-coral font-bold text-sm text-center">
            {error}
          </div>
        )}

        {/* Submit */}
        <KumiButton
          type="submit"
          variant="success"
          fullWidth
          size="lg"
          loading={loading}
        >
          Create My Account 🎉
        </KumiButton>
      </form>

      <div className="mt-4 rounded-2xl border border-kumi-blue/30 bg-kumi-blue/10 px-3 py-2">
        <p className="text-xs font-bold text-kumi-blue-dark text-center">
          Start free and learn with games, tests and XP rewards.
        </p>
      </div>

      <p className="text-center mt-6 text-kumi-muted font-semibold">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-kumi-blue font-extrabold hover:underline"
        >
          Log In
        </Link>
      </p>
    </KumiCard>
  );
}
