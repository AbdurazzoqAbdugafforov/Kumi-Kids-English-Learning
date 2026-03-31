export const AVATAR_SHOP_ITEMS = [
  { id: "Penguin", name: "Classic Penguin", price: 0, rarity: "Common" },
  { id: "TigerKid", name: "Tiger Kid", price: 120, rarity: "Rare" },
  { id: "GalaxyHero", name: "Galaxy Hero", price: 220, rarity: "Epic" },
  { id: "NinjaFox", name: "Ninja Fox", price: 260, rarity: "Epic" },
  { id: "RoyalLion", name: "Royal Lion", price: 350, rarity: "Legendary" },
  { id: "SkyPanda", name: "Sky Panda", price: 180, rarity: "Rare" },
  { id: "BubbleBear", name: "Bubble Bear", price: 200, rarity: "Rare" },
  { id: "CyberCat", name: "Cyber Cat", price: 260, rarity: "Epic" },
  { id: "StarKoala", name: "Star Koala", price: 280, rarity: "Epic" },
  { id: "DragonCub", name: "Dragon Cub", price: 420, rarity: "Legendary" },
  { id: "RainbowBunny", name: "Rainbow Bunny", price: 160, rarity: "Rare" },
  { id: "IcePenguin", name: "Ice Penguin", price: 240, rarity: "Epic" },
  { id: "RocketRaccoon", name: "Rocket Raccoon", price: 300, rarity: "Epic" },
  { id: "GoldenLion", name: "Golden Lion", price: 520, rarity: "Legendary" },
  { id: "MoonOwl", name: "Moon Owl", price: 190, rarity: "Rare" },
] as const;

// Featured avatar promotion
export const FEATURED_AVATAR = {
  id: "NinjaFox",
  discountPercent: 30, // percent off
  endsAt: "2026-04-10T23:59:59.000Z",
};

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
  startsAt: "2026-04-01T07:00:00.000Z",
  endsAt: "2026-04-15T23:59:59.000Z",
} as const;

export type AvatarShopItem = (typeof AVATAR_SHOP_ITEMS)[number];
