"use client";

import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/shared/utils/utils";

type CardVariant =
  | "default"
  | "yellow"
  | "blue"
  | "green"
  | "coral"
  | "purple"
  | "gradient";

interface KumiCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  hoverable?: boolean;
  padding?: "sm" | "md" | "lg" | "none";
  bordered?: boolean;
}

const variantStyles: Record<CardVariant, string> = {
  default: "bg-white",
  yellow: "bg-kumi-yellow/20 border-kumi-yellow",
  blue: "bg-kumi-blue/20   border-kumi-blue",
  green: "bg-kumi-green/20  border-kumi-green",
  coral: "bg-kumi-coral/20  border-kumi-coral",
  purple: "bg-kumi-purple/20 border-kumi-purple",
  gradient: "kumi-gradient text-white",
};

const paddingStyles = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

/**
 * KumiCard — rounded, high-contrast card for the Kumi Eng design system.
 */
const KumiCard = forwardRef<HTMLDivElement, KumiCardProps>(
  (
    {
      variant = "default",
      hoverable = false,
      padding = "md",
      bordered = false,
      children,
      className,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(
        "rounded-3xl shadow-kumi-card",
        variantStyles[variant],
        paddingStyles[padding],
        bordered && "border-2",
        hoverable && [
          "transition-transform duration-200 cursor-pointer",
          "hover:-translate-y-1 hover:shadow-kumi-lg",
        ],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);

KumiCard.displayName = "KumiCard";

// ─── Sub-components ────────────────────────────────────────────────────────────
const KumiCardHeader = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mb-4", className)} {...props}>
    {children}
  </div>
);
KumiCardHeader.displayName = "KumiCardHeader";

const KumiCardTitle = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) => (
  <h3
    className={cn("text-xl font-extrabold text-kumi-text", className)}
    {...props}
  >
    {children}
  </h3>
);
KumiCardTitle.displayName = "KumiCardTitle";

const KumiCardBody = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("", className)} {...props}>
    {children}
  </div>
);
KumiCardBody.displayName = "KumiCardBody";

const KumiCardFooter = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("mt-4 pt-4 border-t border-black/5", className)}
    {...props}
  >
    {children}
  </div>
);
KumiCardFooter.displayName = "KumiCardFooter";

export {
  KumiCard,
  KumiCardHeader,
  KumiCardTitle,
  KumiCardBody,
  KumiCardFooter,
};
export type { KumiCardProps };
