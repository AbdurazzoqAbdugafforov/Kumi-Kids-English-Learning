"use client";

import { KumiButton } from "@/components/ui/KumiButton";
import { cn } from "@/lib/utils";
import { Check, Crown, Star } from "lucide-react";

type TierName = "Free" | "Pro" | "Premium";

type TierBase = {
  name: TierName;
  price: string;
  priceAnnotation: string;
  subtitle: string;
  highlights: string[];
  main?: boolean;
};

type Tier = TierBase & {
  name: "Free" | "Pro" | "Premium";
  cta: string;
  disabled: boolean;
  onUpgrade?: () => void;
  loading?: boolean;
  current?: boolean;
};

const tiers: TierBase[] = [
  {
    name: "Free",
    price: "$0",
    priceAnnotation: "forever",
    subtitle: "For trying Kumi Kids for free",
    highlights: [
      "Daily lessons and mini tests",
      "Basic AI tutor",
      "Starter avatars",
      "Limited progress rewards",
    ],
  },
  {
    name: "Pro",
    price: "$5",
    priceAnnotation: "per month",
    subtitle: "Best for faster progress",
    highlights: [
      "Everything in Free",
      "Custom AI tutor characters",
      "Exclusive PRO avatars",
      "2× XP from daily tasks",
      "Faster motivation boosts",
    ],
  },
  {
    name: "Premium",
    price: "$9",
    priceAnnotation: "per month",
    subtitle: "Full-focus learning and priority support",
    highlights: [
      "Everything in PRO",
      "Custom learning focus",
      "Unlimited AI-generated lessons",
      "Priority support",
      "Best avatars and premium upgrades",
    ],
    main: true,
  },
];

const TierCard = ({ tier }: { tier: Tier }) => {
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

      <p className="mt-3 text-sm font-semibold text-kumi-muted leading-tight">
        {tier.subtitle}
      </p>

      <div className="mt-4 rounded-xl bg-white/70 p-3">
        <ul className="space-y-1.5 text-sm font-semibold text-kumi-text">
          {tier.highlights.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-kumi-green-dark flex-shrink-0 mt-0.5" />
              <span className="leading-tight">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto">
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
            disabled={tier.disabled || tier.loading}
          >
            {tier.cta}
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
        cta = "Downgrade";
      } else if (t.name === "Premium") {
        cta = "Upgrade to Premium";
        disabled = false;
        onUpgradeAction = () => onUpgrade("premium");
      }
    } else if (normalizedPlan === "premium") {
      if (t.name === "Free" || t.name === "Pro") {
        cta = "Downgrade";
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
        <TierCard key={tier.name} tier={tier as Tier} />
      ))}
    </div>
  );
};
