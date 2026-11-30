export type SubscriptionPlanId = "free" | "pro" | "premium";

export interface SubscriptionTierConfig {
  id: SubscriptionPlanId;
  name: "Free" | "Pro" | "Premium";
  price: string;
  priceAnnotation: string;
  subtitle: string;
  badge: string;
  dailyLessonLimit: number;
  features: string[];
  main?: boolean;
}

export const SUBSCRIPTION_TIERS: SubscriptionTierConfig[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    priceAnnotation: "forever",
    subtitle: "Best for students who are just getting started",
    badge: "Starter",
    dailyLessonLimit: 3,
    features: [
      "3 lessons per day",
      "Basic AI tutor",
      "Starter avatar pack",
      "Daily streak rewards",
      "Community support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$5",
    priceAnnotation: "per month",
    subtitle: "For focused learners who want faster progress",
    badge: "Most Popular",
    dailyLessonLimit: 10,
    features: [
      "10 lessons per day",
      "Advanced AI tutor",
      "Voice practice mode",
      "All avatar shop items unlocked",
      "Detailed progress analytics",
      "Ad-free learning",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$9",
    priceAnnotation: "per month",
    subtitle: "For full power learning with all premium tools",
    badge: "All Access",
    dailyLessonLimit: Infinity,
    features: [
      "Unlimited lessons",
      "Premium AI coach",
      "Smart speaking feedback",
      "All avatars + premium drops",
      "Priority support",
      "Early access to new games",
      "Family progress report",
    ],
    main: true,
  },
];
