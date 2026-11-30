"use client";

import { cn } from "@/shared/utils/utils";

interface CurrencyIconProps {
  size?: number;
  className?: string;
}

export function CurrencyIcon({ size = 16, className }: CurrencyIconProps) {
  return (
    <span
      role="img"
      aria-label="Kumi Dollar"
      style={{ fontSize: `${size}px`, lineHeight: 1 }}
      className={cn("inline-flex items-center justify-center leading-none", className)}
    >
      🪙
    </span>
  );
}
