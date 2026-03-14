export const AVATAR_SHOP_ITEMS = [
  { id: "Penguin", name: "Classic Penguin", price: 0, rarity: "Common" },
  { id: "TigerKid", name: "Tiger Kid", price: 120, rarity: "Rare" },
  { id: "GalaxyHero", name: "Galaxy Hero", price: 220, rarity: "Epic" },
  { id: "NinjaFox", name: "Ninja Fox", price: 260, rarity: "Epic" },
  { id: "RoyalLion", name: "Royal Lion", price: 350, rarity: "Legendary" },
] as const;

export const SEASONAL_EVENT = {
  id: "spring-2026",
  title: "Spring XP Festival",
  rewardXp: 120,
  rewardCoins: 150,
  mission: "Complete 3 tests this week and keep average score at least 60%.",
  requirements: {
    weeklySessions: 3,
    minAverageScore: 60,
  },
  endsAt: "2026-04-15T23:59:59.000Z",
} as const;

export type AvatarShopItem = (typeof AVATAR_SHOP_ITEMS)[number];
