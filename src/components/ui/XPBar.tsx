"use client";

import { Star } from "lucide-react";
import { xpProgress } from "@/lib/utils";
import { ProgressBar } from "./ProgressBar";

interface XPBarProps {
  xp: number;
  level: number;
}

export function XPBar({ xp, level }: XPBarProps) {
  const { current, needed, percent } = xpProgress(xp);

  return (
    <div className="flex items-center gap-3">
      {/* Level badge */}
      <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-kumi-yellow border-b-4 border-kumi-yellow-dark shadow-kumi-sm">
        <span className="text-sm font-extrabold text-kumi-text">{level}</span>
      </div>

      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-bold text-kumi-muted flex items-center gap-1">
            <Star className="w-3 h-3 fill-kumi-yellow text-kumi-yellow" />
            {current} / {needed} XP
          </span>
          <span className="text-xs font-bold text-kumi-muted">
            Lv {level + 1}
          </span>
        </div>
        <ProgressBar value={percent} color="yellow" size="sm" />
      </div>
    </div>
  );
}
