export type GameId =
  | "word-match"
  | "animal-guess"
  | "count100"
  | "spelling"
  | "missing-word"
  | "category-pick"
  | "lucky-machine"
  | "house-builder"
  | "flash-sprint"
  | "rhyme-match";

export interface GameMeta {
  id: GameId;
  emoji: string;
  title: string;
  description: string;
  what: string;
  difficulty: 1 | 2 | 3;
  bgClass: string;
  borderClass: string;
  accentClass: string;
  badgeVariant: "green" | "yellow" | "coral" | "blue";
  comingSoon?: boolean;
}

export interface GameConfigItem {
  id: GameId;
  enabled: boolean;
  weight: number;
}

export interface GameConfig {
  rotationSize: number;
  items: GameConfigItem[];
}

type GameConfigLike = {
  rotationSize?: number;
  items?: Array<{
    id: string;
    enabled: boolean;
    weight: number;
  }>;
};

export const GAME_CATALOG: GameMeta[] = [
  {
    id: "word-match",
    emoji: "🔤",
    title: "Word Match",
    description: "Chapdagi so'zni o'ngdagi ma'nosi bilan moslang.",
    what: "So'z turkumlari va ma'nolari",
    difficulty: 2,
    bgClass: "bg-kumi-blue/10",
    borderClass: "border-kumi-blue/30",
    accentClass: "text-kumi-blue-dark",
    badgeVariant: "yellow",
  },
  {
    id: "animal-guess",
    emoji: "🐾",
    title: "Animal Guess",
    description: "Emoji bo'yicha hayvon nomini ingliz tilida toping.",
    what: "Hayvon nomlari",
    difficulty: 1,
    bgClass: "bg-kumi-green/10",
    borderClass: "border-kumi-green/30",
    accentClass: "text-kumi-green-dark",
    badgeVariant: "green",
  },
  {
    id: "count100",
    emoji: "💯",
    title: "Count to 100",
    description: "Ketma-ketlikdagi bo'sh joyni to'g'ri son bilan to'ldiring.",
    what: "Raqamlar va sanash",
    difficulty: 2,
    bgClass: "bg-kumi-yellow/10",
    borderClass: "border-kumi-yellow/50",
    accentClass: "text-kumi-yellow-dark",
    badgeVariant: "yellow",
  },
  {
    id: "house-builder",
    emoji: "🏡",
    title: "House Builder 3D",
    description:
      "Kumi Dollar sarflab 3D uy qismlarini bosqichma-bosqich quring.",
    what: "Rejalash, qurish va Kumi Dollar boshqaruvi",
    difficulty: 2,
    bgClass: "bg-kumi-blue/10",
    borderClass: "border-kumi-blue/30",
    accentClass: "text-kumi-blue-dark",
    badgeVariant: "blue",
  },
  {
    id: "flash-sprint",
    emoji: "⚡",
    title: "Flash Card Sprint",
    description: "Artiklni to‘g‘ri tanlab so‘zni yutib oling.",
    what: "Tezkor artikl va so‘z birikmalari",
    difficulty: 1,
    bgClass: "bg-kumi-yellow/10",
    borderClass: "border-kumi-yellow/40",
    accentClass: "text-kumi-yellow-dark",
    badgeVariant: "yellow",
  },
  {
    id: "rhyme-match",
    emoji: "🎵",
    title: "Rhyme Match",
    description: "Ohangdosh so‘zni toping va boshing.",
    what: "Talaffuz va ohang",
    difficulty: 1,
    bgClass: "bg-kumi-blue/10",
    borderClass: "border-kumi-blue/30",
    accentClass: "text-kumi-blue-dark",
    badgeVariant: "blue",
  },
  {
    id: "spelling",
    emoji: "✍️",
    title: "Spelling Scramble",
    description: "Aralashtirilgan harflardan to'g'ri inglizcha so'z yozing.",
    what: "Imlo va harflar",
    difficulty: 3,
    bgClass: "bg-kumi-coral/10",
    borderClass: "border-kumi-coral/30",
    accentClass: "text-kumi-coral",
    badgeVariant: "coral",
  },
  {
    id: "missing-word",
    emoji: "🧩",
    title: "Missing Word",
    description: "Choose the best word to complete the sentence.",
    what: "Grammar and sentence building",
    difficulty: 2,
    bgClass: "bg-kumi-blue/10",
    borderClass: "border-kumi-blue/30",
    accentClass: "text-kumi-blue-dark",
    badgeVariant: "blue",
  },
  {
    id: "category-pick",
    emoji: "📚",
    title: "Category Picker",
    description: "Pick the right category for each English word.",
    what: "Vocabulary categories",
    difficulty: 1,
    bgClass: "bg-kumi-green/10",
    borderClass: "border-kumi-green/30",
    accentClass: "text-kumi-green-dark",
    badgeVariant: "green",
  },
  {
    id: "lucky-machine",
    emoji: "🎰",
    title: "Lucky Machine",
    description: "Spin the machine and win surprise prizes.",
    what: "Luck, rewards, and fun surprises",
    difficulty: 1,
    bgClass: "bg-kumi-yellow/10",
    borderClass: "border-kumi-yellow/40",
    accentClass: "text-kumi-yellow-dark",
    badgeVariant: "yellow",
  },
];

export const DEFAULT_GAME_CONFIG: GameConfig = {
  rotationSize: 6,
  items: GAME_CATALOG.map((game) => ({
    id: game.id,
    enabled: true,
    weight: 1,
  })),
};

export function sanitizeGameConfig(input?: GameConfigLike | null): GameConfig {
  const map = new Map(DEFAULT_GAME_CONFIG.items.map((item) => [item.id, item]));
  const validIds = new Set(GAME_CATALOG.map((game) => game.id));

  for (const item of input?.items ?? []) {
    if (!validIds.has(item.id as GameId)) continue;
    const gameId = item.id as GameId;
    map.set(gameId, {
      id: gameId,
      enabled: Boolean(item.enabled),
      weight: Math.max(1, Math.min(10, Number(item.weight) || 1)),
    });
  }

  const rotationSizeRaw = Number(
    input?.rotationSize ?? DEFAULT_GAME_CONFIG.rotationSize,
  );
  const rotationSize = Math.max(
    3,
    Math.min(
      GAME_CATALOG.length,
      rotationSizeRaw || DEFAULT_GAME_CONFIG.rotationSize,
    ),
  );

  return {
    rotationSize,
    items: GAME_CATALOG.map(
      (game) => map.get(game.id) ?? { id: game.id, enabled: true, weight: 1 },
    ),
  };
}

export function withEffectiveGames(config?: Partial<GameConfig> | null) {
  const safeConfig = sanitizeGameConfig(config);
  const itemMap = new Map(safeConfig.items.map((item) => [item.id, item]));

  const games = GAME_CATALOG.map((game) => {
    const cfg = itemMap.get(game.id);
    return {
      ...game,
      enabled: cfg?.enabled ?? true,
      weight: cfg?.weight ?? 1,
    };
  });

  return {
    config: safeConfig,
    games,
  };
}
