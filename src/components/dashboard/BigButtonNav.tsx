"use client";

import Link from "next/link";
import {
  Book,
  Gamepad2,
  Trophy,
  BarChart2,
  GraduationCap,
  Sparkles,
  Crown,
} from "lucide-react";
import { cn } from "@/lib/utils";

const bigButtons = [
  {
    href: "/tests",
    label: "Take a Test",
    emoji: "📝",
    icon: Book,
    color: "bg-kumi-blue border-kumi-blue-dark text-white",
    shadow: "shadow-kumi",
  },
  {
    href: "/games",
    label: "Play Games",
    emoji: "🎮",
    icon: Gamepad2,
    color: "bg-kumi-green border-kumi-green-dark text-kumi-text",
    shadow: "shadow-kumi",
  },
  {
    href: "/lessons",
    label: "Lessons",
    emoji: "📚",
    icon: GraduationCap,
    color: "bg-kumi-yellow border-kumi-yellow-dark text-kumi-text",
    shadow: "shadow-kumi",
  },
  {
    href: "/leaderboard",
    label: "Champions",
    emoji: "🏆",
    icon: Trophy,
    color: "bg-kumi-yellow border-kumi-yellow-dark text-kumi-text",
    shadow: "shadow-kumi",
  },
  {
    href: "/seasonal-event",
    label: "Season Event",
    emoji: "🌟",
    icon: Sparkles,
    color: "bg-kumi-coral border-kumi-coral-dark text-white",
    shadow: "shadow-kumi",
  },
  {
    href: "/avatar-shop",
    label: "Avatar Shop",
    emoji: "👑",
    icon: Crown,
    color: "bg-kumi-yellow border-kumi-yellow-dark text-kumi-text",
    shadow: "shadow-kumi",
  },
  {
    href: "/analytics",
    label: "My Progress",
    emoji: "📊",
    icon: BarChart2,
    color: "bg-kumi-purple border-kumi-purple-dark text-white",
    shadow: "shadow-kumi",
  },
];

export function BigButtonNav() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
      {bigButtons.map(({ href, label, emoji, color, shadow }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            "flex flex-col items-center justify-center gap-2",
            "rounded-3xl border-b-4 px-4 py-6",
            "font-extrabold text-lg text-center",
            "transition-all duration-100 select-none",
            "hover:brightness-105 active:translate-y-1 active:border-b-0",
            color,
            shadow,
          )}
        >
          <span className="text-4xl">{emoji}</span>
          {label}
        </Link>
      ))}
    </div>
  );
}
