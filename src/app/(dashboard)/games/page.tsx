"use client";

import { useState, useEffect } from "react";
import { Gamepad2, Star, Trophy, RefreshCw, ChevronLeft } from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { WordMatchGame } from "@/components/games/WordMatch";
import { AnimalGuessGame } from "@/components/games/AnimalGuess";
import { CountToHundredGame } from "@/components/games/CountToHundred";
import { SpellingScrambleGame } from "@/components/games/SpellingScramble";
import { MissingWordGame } from "@/components/games/MissingWord";
import { CategoryPickerGame } from "@/components/games/CategoryPicker";
import { LuckyMachineGame } from "@/components/games/LuckyMachine";
import { HouseBuilderGame } from "@/components/games/HouseBuilder";
import { FlashCardSprintGame } from "@/components/games/FlashCardSprint";
import { RhymeMatchGame } from "@/components/games/RhymeMatch";
import { useAuth } from "@/components/providers/AuthProvider";
import { useDisplayMode } from "@/components/providers/DisplayModeProvider";

type GameId =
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
interface GameMeta {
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

const GAMES: GameMeta[] = [
  {
    id: "word-match",
    emoji: "\u{1F524}",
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
    emoji: "\u{1F43E}",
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
    emoji: "\u{1F4AF}",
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
    description: "Coin sarflab 3D uy qismlarini bosqichma-bosqich quring.",
    what: "Rejalash, qurish va coin boshqaruvi",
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
    emoji: "\u270F\uFE0F",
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

const LS_KEY = "kumi-games-plays";
const REWARD_LS_KEY = "kumi-games-rewards";

interface RewardState {
  xp: number;
  coins: number;
}

interface GameRewardPayload {
  xp: number;
  coins: number;
  source: "missing-word" | "category-pick" | "lucky-machine";
}

interface GameSpendPayload {
  coins: number;
  source: "lucky-machine-spin" | "house-builder-build";
}

function loadPlays(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function loadRewards(): RewardState {
  if (typeof window === "undefined") return { xp: 0, coins: 0 };
  try {
    const parsed = JSON.parse(localStorage.getItem(REWARD_LS_KEY) ?? "{}");
    return {
      xp: Number(parsed.xp ?? 0),
      coins: Number(parsed.coins ?? 0),
    };
  } catch {
    return { xp: 0, coins: 0 };
  }
}

function DifficultyStars({ level }: { level: 1 | 2 | 3 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3].map((s) => (
        <Star
          key={s}
          className={`w-3.5 h-3.5 ${
            s <= level
              ? "text-kumi-yellow-dark fill-kumi-yellow"
              : "text-black/15"
          }`}
        />
      ))}
    </div>
  );
}

export default function GamesPage() {
  const { user, refresh } = useAuth();
  const { isParentsMode } = useDisplayMode();
  const [active, setActive] = useState<GameId | null>(null);
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [rewards, setRewards] = useState<RewardState>({ xp: 0, coins: 0 });
  const [wallet, setWallet] = useState<RewardState>({ xp: 0, coins: 0 });
  const [gameKey, setGameKey] = useState(0);

  useEffect(() => {
    setPlays(loadPlays());
    setRewards(loadRewards());
  }, []);

  useEffect(() => {
    if (!user) return;
    setWallet({
      xp: Number(user.xp ?? 0),
      coins: Number(user.coins ?? 0),
    });
  }, [user]);

  const grantReward = (reward: GameRewardPayload) => {
    setRewards((prev) => {
      const next = {
        xp: prev.xp + reward.xp,
        coins: prev.coins + reward.coins,
      };
      localStorage.setItem(REWARD_LS_KEY, JSON.stringify(next));
      return next;
    });

    setWallet((prev) => ({
      xp: prev.xp + reward.xp,
      coins: prev.coins + reward.coins,
    }));

    fetch("/api/progress/game-reward", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reward),
    })
      .then(() => refresh())
      .catch(() => {
        // Keep local rewards even if network sync fails.
      });
  };

  const spendCoins = (spend: GameSpendPayload) => {
    if (wallet.coins < spend.coins) return false;

    setWallet((prev) => ({
      xp: prev.xp,
      coins: prev.coins - spend.coins,
    }));

    fetch("/api/progress/game-spend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(spend),
    })
      .then(() => refresh())
      .catch(() => {
        setWallet((prev) => ({
          xp: prev.xp,
          coins: prev.coins + spend.coins,
        }));
      });

    return true;
  };

  const launchGame = (id: GameId) => {
    const current = loadPlays();
    const updated = { ...current, [id]: (current[id] ?? 0) + 1 };
    localStorage.setItem(LS_KEY, JSON.stringify(updated));
    setPlays(updated);
    setActive(id);
    setGameKey((k) => k + 1);
  };

  const totalPlays = Object.values(plays).reduce((s, v) => s + v, 0);
  const activeMeta = GAMES.find((g) => g.id === active);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-kumi-text flex items-center gap-3">
            <Gamepad2 className="w-9 h-9 text-kumi-green-dark" />
            {isParentsMode ? "Fun Games" : "Fun Games \u{1F3AE}"}
          </h1>
          <p className="text-kumi-muted font-semibold mt-1">
            {isParentsMode
              ? "O'yin orqali ingliz tilini o'rganish."
              : "O'yin o'ynab ingliz tilini o'rgan! \u{1F680}"}
          </p>
        </div>
        <KumiCard
          variant="yellow"
          bordered
          className="flex items-center gap-3 w-full sm:w-auto"
        >
          <Trophy className="w-5 h-5 text-kumi-yellow-dark" />
          <div>
            <p className="text-xl font-black text-kumi-text">{totalPlays}</p>
            <p className="text-xs font-bold text-kumi-muted">O'yin o'ynaldi</p>
          </div>
        </KumiCard>
        <KumiCard
          variant="green"
          bordered
          className="flex items-center gap-3 w-full sm:w-auto"
        >
          <div>
            <p className="text-xl font-black text-kumi-text">
              🪙 {wallet.coins}
            </p>
            <p className="text-xs font-bold text-kumi-muted">
              {user?.role === "admin" ? "Admin coins" : "Your coins"}
            </p>
          </div>
        </KumiCard>
      </div>

      {/* Active game panel */}
      {active && activeMeta && (
        <div
          className={`rounded-3xl border-2 ${activeMeta.borderClass} ${activeMeta.bgClass} p-5 space-y-4 animate-slide-up`}
        >
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{activeMeta.emoji}</span>
              <div>
                <p className="font-extrabold text-kumi-text text-lg leading-tight">
                  {activeMeta.title}
                </p>
                <DifficultyStars level={activeMeta.difficulty} />
              </div>
              <KumiBadge variant="green" size="sm" label="Joriy o'yin" />
            </div>
            <div className="flex gap-2">
              <KumiButton
                size="sm"
                variant="outline"
                icon={<RefreshCw className="w-4 h-4" />}
                onClick={() => setGameKey((k) => k + 1)}
              >
                Restart
              </KumiButton>
              <KumiButton
                size="sm"
                variant="outline"
                icon={<ChevronLeft className="w-4 h-4" />}
                onClick={() => setActive(null)}
              >
                {isParentsMode ? "Back" : "Orqaga"}
              </KumiButton>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
            {active === "word-match" && <WordMatchGame key={gameKey} />}
            {active === "animal-guess" && <AnimalGuessGame key={gameKey} />}
            {active === "count100" && <CountToHundredGame key={gameKey} />}
            {active === "spelling" && <SpellingScrambleGame key={gameKey} />}
            {active === "flash-sprint" && <FlashCardSprintGame key={gameKey} />}
            {active === "rhyme-match" && <RhymeMatchGame key={gameKey} />}
            {active === "missing-word" && (
              <MissingWordGame key={gameKey} onReward={grantReward} />
            )}
            {active === "category-pick" && (
              <CategoryPickerGame key={gameKey} onReward={grantReward} />
            )}
            {active === "lucky-machine" && (
              <LuckyMachineGame
                key={gameKey}
                onReward={grantReward}
                availableCoins={wallet.coins}
                onSpendCoins={spendCoins}
              />
            )}
            {active === "house-builder" && (
              <HouseBuilderGame
                key={gameKey}
                availableCoins={wallet.coins}
                onSpendCoins={spendCoins}
              />
            )}
          </div>
        </div>
      )}

      {/* Fun games grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {GAMES.map((game) => {
          const isActive = active === game.id;
          const playCount = plays[game.id] ?? 0;
          return (
            <div
              key={game.id}
              className={`rounded-3xl border-2 p-5 transition-all duration-200 ${
                isActive
                  ? `${game.bgClass} ${game.borderClass} shadow-md`
                  : "bg-white border-black/10 hover:border-black/20 hover:shadow-sm"
              }`}
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="text-4xl leading-none">{game.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-extrabold text-kumi-text text-lg leading-tight">
                      {game.title}
                    </p>
                    {isActive && (
                      <KumiBadge variant="green" size="sm" label="▶ Joriy" />
                    )}
                    {game.comingSoon && (
                      <KumiBadge
                        variant="yellow"
                        size="sm"
                        label="Will be added soon"
                      />
                    )}
                  </div>
                  <DifficultyStars level={game.difficulty} />
                </div>
                {playCount > 0 && (
                  <div className="text-right shrink-0">
                    <p className="text-sm font-extrabold text-kumi-muted">
                      {playCount}x
                    </p>
                    <p className="text-xs text-kumi-muted">o'ynaldi</p>
                  </div>
                )}
              </div>

              <p className="text-sm font-semibold text-kumi-muted mb-1">
                {game.description}
              </p>
              <p className={`text-xs font-extrabold ${game.accentClass} mb-4`}>
                {"📚"} {game.what}
              </p>

              <div className="flex items-center justify-between gap-2">
                <KumiBadge
                  variant={
                    game.difficulty === 1
                      ? "green"
                      : game.difficulty === 2
                        ? "yellow"
                        : "coral"
                  }
                  size="sm"
                  label={
                    game.difficulty === 1
                      ? "Oson"
                      : game.difficulty === 2
                        ? "O'rta"
                        : "Qiyin"
                  }
                />
                <KumiButton
                  size="sm"
                  variant={isActive ? "outline" : "primary"}
                  onClick={() => launchGame(game.id)}
                >
                  {isActive
                    ? isParentsMode
                      ? "Qayta o'yna"
                      : "Qayta o'yna 🔄"
                    : isParentsMode
                      ? "O'ynash"
                      : "O'ynash! 🚀"}
                </KumiButton>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tips */}
      <KumiCard variant="blue" bordered className="flex items-start gap-3">
        <Gamepad2 className="w-5 h-5 text-kumi-blue-dark shrink-0 mt-0.5" />
        <p className="font-bold text-kumi-text text-sm">
          {isParentsMode
            ? "Maslahat: har bir o'yinni kamida 3 marta o'ynating. Takrorlash — o'rganishni mustahkamlaydi."
            : "Har kuni o'ynasang — so'zlar yodda qoladi! \u{1F9E0}\u2728"}
        </p>
      </KumiCard>
    </div>
  );
}
