"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface CurrencyIconProps {
  size?: number;
  className?: string;
}

export function CurrencyIcon({ size = 16, className }: CurrencyIconProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-label="Kumi Dollar"
        className={cn("inline-flex leading-none", className)}
      >
        🪙
      </span>
    );
  }

  return (
    <Image
      src="/kumi-dollar.png"
      alt="Kumi Dollar"
      width={size}
      height={size}
      className={cn("inline-block rounded-sm object-cover", className)}
      onError={() => setFailed(true)}
      unoptimized
    />
  );
}
