"use client";

import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { cn } from "@/shared/utils/utils";
import { Check, Crown, Star } from "lucide-react";
import {
  SUBSCRIPTION_TIERS,
  type SubscriptionTierConfig,
} from "@/frontend/config/plans";

type Tier = SubscriptionTierConfig & {
  cta: string;
  disabled: boolean;
  onUpgrade?: () => void;
  loading?: boolean;
  current?: boolean;
};

const tiers = SUBSCRIPTION_TIERS;

type TierCardProps = { tier: Tier; currentPlan: string };

const TierCard = ({ tier, currentPlan }: TierCardProps) => {
  const isLowerTier =
    (currentPlan === "premium" && tier.name !== "Premium") ||
    (currentPlan === "pro" && tier.name === "Free");

  return (
    <div
      className={cn(
        "rounded-3xl p-5 border-2 flex flex-col h-full shadow-sm",
        tier.main
          ? "bg-kumi-card border-kumi-purple/40"
          : "bg-kumi-bg border-black/10",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3">
        <h3
          className={cn(
            "text-2xl font-black flex items-center gap-2",
            tier.main ? "text-kumi-purple-dark" : "text-kumi-text",
          )}
        >
          {tier.name === "Pro" && (
            <Star className="w-6 h-6 text-kumi-yellow fill-kumi-yellow shrink-0" />
          )}
          {tier.name === "Premium" && (
            <Crown className="w-6 h-6 text-kumi-purple-dark fill-kumi-purple-dark shrink-0" />
          )}
          <span>{tier.name}</span>
        </h3>

        <div className="flex items-baseline gap-1 shrink-0">
          <p className="text-4xl font-black leading-none text-kumi-text">
            {tier.price}
          </p>
          <p className="text-sm font-bold text-kumi-muted">
            /{tier.priceAnnotation}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "mt-3 inline-flex w-fit px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide",
          tier.main
            ? "bg-kumi-purple/15 text-kumi-purple-dark"
            : tier.name === "Pro"
              ? "bg-kumi-yellow/25 text-kumi-yellow-dark"
              : "bg-black/5 text-kumi-muted",
        )}
      >
        {tier.badge}
      </div>

      <p className="mt-3 text-sm font-semibold text-kumi-muted leading-tight">
        {tier.subtitle}
      </p>

      <div className="mt-4 rounded-xl bg-white/70 p-3 flex-1 overflow-y-auto">
        <ul className="space-y-2 text-sm font-semibold text-kumi-text">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-kumi-green-dark flex-shrink-0 mt-0.5" />
              <span className="leading-tight">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        {tier.current ? (
          <div className="w-full text-center px-4 py-3 rounded-2xl border-2 border-kumi-yellow bg-kumi-yellow/20 text-kumi-yellow-dark font-black">
            Current Plan
          </div>
        ) : (
          <KumiButton
            variant={
              tier.disabled ? "outline" : tier.main ? "secondary" : "primary"
            }
            onClick={tier.onUpgrade}
            loading={tier.loading}
            className="w-full"
            size="md"
            disabled={tier.disabled || tier.loading || isLowerTier}
          >
            {isLowerTier ? "Contact Telegram" : tier.cta}
          </KumiButton>
        )}
      </div>
    </div>
  );
};

export const SubscriptionTiers = ({
  currentPlan,
  onUpgrade,
  loading,
}: {
  currentPlan: "free" | "pro" | "premium" | string | undefined;
  onUpgrade: (plan: "pro" | "premium") => void;
  loading: boolean;
}) => {
  const normalizedPlan = (currentPlan || "free").toLowerCase();

  const displayTiers = tiers.map((t) => {
    const isCurrent = t.name.toLowerCase() === normalizedPlan;
    let cta = "Upgrade";
    let disabled = true;
    let onUpgradeAction: (() => void) | undefined;

    if (isCurrent) {
      cta = "Current Plan";
    } else if (normalizedPlan === "free") {
      if (t.name === "Free") {
        cta = "Current Plan";
      } else if (t.name === "Pro") {
        cta = "Upgrade to Pro";
        disabled = false;
        onUpgradeAction = () => onUpgrade("pro");
      } else {
        cta = "Upgrade to Premium";
        disabled = false;
        onUpgradeAction = () => onUpgrade("premium");
      }
    } else if (normalizedPlan === "pro") {
      if (t.name === "Free") {
        cta = "Starter Plan";
      } else if (t.name === "Premium") {
        cta = "Upgrade to Premium";
        disabled = false;
        onUpgradeAction = () => onUpgrade("premium");
      }
    } else if (normalizedPlan === "premium") {
      if (t.name === "Pro") {
        cta = "Included in Premium";
      } else if (t.name === "Free") {
        cta = "Starter Plan";
      }
    }

    const isLoading = loading && !disabled && !isCurrent;

    return {
      ...t,
      cta,
      disabled,
      onUpgrade: onUpgradeAction,
      loading: isLoading,
      current: isCurrent,
    };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 xl:gap-6 items-stretch">
      {displayTiers.map((tier) => (
        <TierCard
          key={tier.name}
          tier={tier as Tier}
          currentPlan={normalizedPlan}
        />
      ))}
    </div>
  );
};
