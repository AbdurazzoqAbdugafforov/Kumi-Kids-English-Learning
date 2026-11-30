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

function daysFromNowIso(days: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString();
}

function startOfTodayIso(): string {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d.toISOString();
}

// Dynamic default featured avatar promotion (used only when no DB promo is configured)
export const FEATURED_AVATAR = {
  id: "NinjaFox",
  discountPercent: 30,
  get endsAt(): string {
    return daysFromNowIso(7);
  },
};

// Dynamic default seasonal event (used only when no DB event exists yet)
export const SEASONAL_EVENT = {
  id: "kumi-weekly-festival",
  title: "Kumi XP Festival",
  rewardXp: 120,
  rewardCoins: 150,
  mission: "Complete 3 tests this week and keep average score at least 60%.",
  requirements: {
    weeklySessions: 3,
    minAverageScore: 60,
  },
  get startsAt(): string {
    return startOfTodayIso();
  },
  get endsAt(): string {
    return daysFromNowIso(14);
  },
};

export type AvatarShopItem = (typeof AVATAR_SHOP_ITEMS)[number];
