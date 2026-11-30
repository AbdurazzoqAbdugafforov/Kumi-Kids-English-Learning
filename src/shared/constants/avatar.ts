const AVATAR_ALIASES: Record<string, string> = {
  penguin: "Penguin",
  pibguin: "Penguin",
  pinguin: "Penguin",
  pingvin: "Penguin",
};

// Free avatars — available to everyone
export const FREE_AVATAR_SEEDS = [
  "Penguin",
  "Liam",
  "Emma",
  "Noah",
  "Olivia",
  "Oliver",
  "Ava",
  "Elijah",
  "Sophia",
  "James",
  "Isabella",
  "Aiden",
  "Mia",
  "Lucas",
  "Luna",
  "Ethan",
  "Aria",
];

// Premium avatars — must be purchased from Avatar Shop
export const PREMIUM_AVATAR_IDS = [
  "TigerKid",
  "GalaxyHero",
  "NinjaFox",
  "RoyalLion",
  "SkyPanda",
  "BubbleBear",
  "CyberCat",
  "StarKoala",
  "DragonCub",
  "RainbowBunny",
  "IcePenguin",
  "RocketRaccoon",
  "GoldenLion",
  "MoonOwl",
];

// All valid seeds (used by resolveAvatar)
export const AVATAR_SEEDS = [...FREE_AVATAR_SEEDS, ...PREMIUM_AVATAR_IDS];

export function normalizeAvatarValue(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return AVATAR_ALIASES[trimmed.toLowerCase()] ?? trimmed;
}

export function avatarUrl(seed: string) {
  return `/avatars/${seed}.svg`;
}

export function resolveAvatar(value: string): string | null {
  const normalized = normalizeAvatarValue(value);
  if (!normalized) return null;
  if (AVATAR_SEEDS.includes(normalized)) return avatarUrl(normalized);
  if (normalized.startsWith("http")) return normalized;
  return null;
}
