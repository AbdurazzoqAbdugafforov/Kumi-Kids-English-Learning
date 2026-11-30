"use client";

import { Clock } from "lucide-react";
import { formatTime } from "@/shared/utils/utils";
import { ProgressBar } from "@/frontend/components/ui/ProgressBar";

interface TestProgressBarProps {
  current: number;
  total: number;
  timeLeft: number;
  timeLimit: number;
}

export function TestProgressBar({
  current,
  total,
  timeLeft,
  timeLimit,
}: TestProgressBarProps) {
  const questionPct = Math.round(((current - 1) / total) * 100);
  const timePct = (timeLeft / timeLimit) * 100;
  const timeColor = timePct > 50 ? "green" : timePct > 20 ? "yellow" : "coral";

  return (
    <div className="bg-white rounded-3xl shadow-kumi-card border border-black/5 p-4 space-y-3">
      {/* Question counter + timer */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-extrabold text-kumi-text">
          Question {current} of {total}
        </span>
        <span
          className={`flex items-center gap-1 text-sm font-extrabold ${
            timeColor === "coral"
              ? "text-kumi-coral animate-pulse"
              : "text-kumi-muted"
          }`}
        >
          <Clock className="w-4 h-4" />
          {formatTime(timeLeft)}
        </span>
      </div>

      {/* Question progress */}
      <div className="flex items-center justify-between text-[11px] font-extrabold text-kumi-muted">
        <span>Progress</span>
        <span>{questionPct}%</span>
      </div>
      <ProgressBar value={current - 1} max={total} color="blue" size="md" />

      {/* Time progress */}
      <div className="flex items-center justify-between text-[11px] font-extrabold text-kumi-muted">
        <span>Time left</span>
        <span>{Math.round(timePct)}%</span>
      </div>
      <ProgressBar
        value={timeLeft}
        max={timeLimit}
        color={timeColor}
        size="sm"
      />
    </div>
  );
}
