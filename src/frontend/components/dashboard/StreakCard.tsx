"use client";

import { Flame } from "lucide-react";
import { KumiCard } from "@/frontend/components/ui/KumiCard";

interface StreakCardProps {
  streak: number;
}

export function StreakCard({ streak }: StreakCardProps) {
  const getBonusLabel = () => {
    if (streak >= 30) return "2× XP Bonus 🚀";
    if (streak >= 14) return "1.75× XP Bonus ⚡";
    if (streak >= 7) return "1.5× XP Bonus 🔥";
    if (streak >= 3) return "1.25× XP Bonus ✨";
    return "Keep going! 💪";
  };

  const flameColor =
    streak >= 14
      ? "text-kumi-coral"
      : streak >= 7
        ? "text-orange-500"
        : "text-kumi-yellow-dark";

  return (
    <KumiCard variant="yellow" bordered className="text-center">
      <div className="flex flex-col items-center gap-1">
        <Flame
          className={`w-10 h-10 ${flameColor} ${streak > 0 ? "animate-bounce" : ""}`}
        />
        <p className="text-4xl font-black text-kumi-text">{streak}</p>
        <p className="text-sm font-bold text-kumi-muted">Day Streak</p>
        <span className="mt-1 text-xs font-extrabold bg-kumi-yellow px-3 py-1 rounded-full shadow-kumi-sm border-b-2 border-kumi-yellow-dark">
          {getBonusLabel()}
        </span>
      </div>
    </KumiCard>
  );
}
