"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/shared/utils/utils";

type Variant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "ghost"
  | "outline";
type Size = "sm" | "md" | "lg" | "xl";

interface KumiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-kumi-yellow  border-kumi-yellow-dark text-kumi-text   hover:brightness-105 active:translate-y-1 active:border-b-0",
  secondary:
    "bg-kumi-blue    border-kumi-blue-dark   text-white        hover:brightness-105 active:translate-y-1 active:border-b-0",
  success:
    "bg-kumi-green   border-kumi-green-dark  text-kumi-text   hover:brightness-105 active:translate-y-1 active:border-b-0",
  danger:
    "bg-kumi-coral   border-kumi-coral-dark  text-white        hover:brightness-105 active:translate-y-1 active:border-b-0",
  ghost:
    "bg-transparent  border-transparent       text-kumi-text   hover:bg-black/5",
  outline:
    "bg-white        border-kumi-yellow-dark text-kumi-text   hover:bg-kumi-yellow/20 active:translate-y-1 active:border-b-0",
};

const sizeStyles: Record<Size, string> = {
  sm: "text-sm  px-4  py-2  rounded-2xl border-b-2",
  md: "text-base px-6  py-3  rounded-3xl border-b-4",
  lg: "text-lg  px-8  py-4  rounded-3xl border-b-4 font-bold",
  xl: "text-2xl px-10 py-5  rounded-4xl border-b-4 font-extrabold",
};

/**
 * KumiButton — the primary button component for Kumi Eng.
 * Features 3D "push" effect via border-b, haptic-style animation.
 */
const KumiButton = forwardRef<HTMLButtonElement, KumiButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      icon,
      iconRight,
      children,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          // base styles
          "inline-flex items-center justify-center gap-2",
          "font-bold tracking-wide",
          "transition-all duration-100",
          "select-none cursor-pointer",
          "shadow-kumi",
          // variant + size
          variantStyles[variant],
          sizeStyles[size],
          // full width
          fullWidth && "w-full",
          // disabled state
          isDisabled &&
            "opacity-50 cursor-not-allowed active:translate-y-0 active:border-b-4",
          className,
        )}
        {...props}
      >
        {loading ? (
          <span className="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          icon
        )}
        {children}
        {!loading && iconRight}
      </button>
    );
  },
);

KumiButton.displayName = "KumiButton";

export { KumiButton };
export type { KumiButtonProps, Variant as ButtonVariant, Size as ButtonSize };
