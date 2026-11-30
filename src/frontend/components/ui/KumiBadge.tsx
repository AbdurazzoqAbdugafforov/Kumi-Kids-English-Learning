"use client";

import { cn } from "@/shared/utils/utils";

type BadgeVariant = "yellow" | "blue" | "green" | "coral" | "purple" | "gray";
type BadgeSize = "sm" | "md" | "lg";

interface KumiBadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  yellow: "bg-kumi-yellow      text-kumi-text",
  blue: "bg-kumi-blue        text-white",
  green: "bg-kumi-green       text-kumi-text",
  coral: "bg-kumi-coral       text-white",
  purple: "bg-kumi-purple      text-kumi-text",
  gray: "bg-gray-200         text-gray-700",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "text-xs  px-2  py-0.5 rounded-lg",
  md: "text-sm  px-3  py-1   rounded-xl",
  lg: "text-base px-4 py-1.5 rounded-2xl",
};

export function KumiBadge({
  label,
  variant = "yellow",
  size = "md",
  icon,
  className,
}: KumiBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-bold select-none",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
    >
      {icon}
      {label}
    </span>
  );
}

// Difficulty badge
const difficultyMap: Record<string, BadgeVariant> = {
  easy: "green",
  medium: "yellow",
  hard: "coral",
};

export function DifficultyBadge({ difficulty }: { difficulty: string }) {
  return (
    <KumiBadge
      label={difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
      variant={difficultyMap[difficulty] ?? "gray"}
    />
  );
}
