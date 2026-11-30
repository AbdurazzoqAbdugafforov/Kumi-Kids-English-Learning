"use client";

import { cn } from "@/shared/utils/utils";

interface ProgressBarProps {
  value: number; // 0–100
  max?: number;
  color?: "yellow" | "blue" | "green" | "coral" | "purple";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
  className?: string;
}

const colorStyles = {
  yellow: "bg-kumi-yellow",
  blue: "bg-kumi-blue",
  green: "bg-kumi-green",
  coral: "bg-kumi-coral",
  purple: "bg-kumi-purple",
};

const sizeStyles = {
  sm: "h-2  rounded-full",
  md: "h-4  rounded-full",
  lg: "h-6  rounded-full",
};

export function ProgressBar({
  value,
  max = 100,
  color = "yellow",
  size = "md",
  showLabel = false,
  label,
  animated = true,
  className,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("w-full", className)}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-bold text-kumi-text">{label}</span>
          <span className="text-sm font-bold text-kumi-muted">
            {Math.round(pct)}%
          </span>
        </div>
      )}
      <div className={cn("bg-black/10 w-full", sizeStyles[size])}>
        <div
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          style={{ width: `${pct}%` }}
          className={cn(
            colorStyles[color],
            sizeStyles[size],
            "shadow-inner",
            animated && "transition-all duration-500 ease-out",
          )}
        />
      </div>
    </div>
  );
}
