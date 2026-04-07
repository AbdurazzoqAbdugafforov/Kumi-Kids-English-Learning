"use client";

import { useState, useEffect, useRef } from "react";
import { Gamepad2, Star, RefreshCw, ChevronLeft, Shuffle } from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { CurrencyIcon } from "@/components/ui/CurrencyIcon";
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
import {
  DEFAULT_GAME_CONFIG,
  GameId,
  GameMeta,
  withEffectiveGames,
} from "@/lib/game-catalog";

const REWARD_LS_KEY = "kumi-games-rewards";
const RECENT_GAMES_LS_KEY = "kumi-recent-games";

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

type GameWithConfig = GameMeta & {
  enabled: boolean;
  weight: number;
};

function shuffleList<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function pickRotationByWeight(games: GameWithConfig[], amount: number) {
  const pool = [...games];
  const picked: GameWithConfig[] = [];
  const limit = Math.min(amount, pool.length);

  while (picked.length < limit && pool.length > 0) {
    const totalWeight = pool.reduce((sum, game) => sum + game.weight, 0);
    let random = Math.random() * totalWeight;
    let chosenIndex = 0;

    for (let index = 0; index < pool.length; index += 1) {
      random -= pool[index].weight;
      if (random <= 0) {
        chosenIndex = index;
        break;
      }
    }

    picked.push(pool[chosenIndex]);
    pool.splice(chosenIndex, 1);
  }

  return shuffleList(picked);
}

function loadRecentGames(): GameId[] {
  if (typeof window === "undefined") return [];

  try {
    const parsed = JSON.parse(
      localStorage.getItem(RECENT_GAMES_LS_KEY) ?? "[]",
    );
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

function saveRecentGame(id: GameId) {
  if (typeof window === "undefined") return;

  const recent = loadRecentGames().filter((item) => item !== id);
  const next = [id, ...recent].slice(0, 3);
  localStorage.setItem(RECENT_GAMES_LS_KEY, JSON.stringify(next));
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
  const [rewards, setRewards] = useState<RewardState>({ xp: 0, coins: 0 });
  const [wallet, setWallet] = useState<RewardState>({ xp: 0, coins: 0 });
  const [games, setGames] = useState<GameWithConfig[]>(
    withEffectiveGames(DEFAULT_GAME_CONFIG).games,
  );
  const [rotationSize, setRotationSize] = useState(
    DEFAULT_GAME_CONFIG.rotationSize,
  );
  const [displayedGames, setDisplayedGames] = useState<GameWithConfig[]>([]);
  const [gameKey, setGameKey] = useState(0);
  const activeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRewards(loadRewards());
  }, []);

  useEffect(() => {
    if (!user) return;
    setWallet({
      xp: Number(user.xp ?? 0),
      coins: Number(user.coins ?? 0),
    });
  }, [user]);

  useEffect(() => {
    if (!active) return;
    activeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [active]);

  useEffect(() => {
    const loadGameConfig = async () => {
      try {
        const response = await fetch("/api/games/config", {
          cache: "no-store",
        });
        if (!response.ok) return;
        const json = await response.json();
        const nextGames = Array.isArray(json?.data?.games)
          ? (json.data.games as GameWithConfig[])
          : [];
        if (nextGames.length > 0) {
          setGames(nextGames);
        }
        const nextRotation = Number(json?.data?.config?.rotationSize);
        if (Number.isFinite(nextRotation) && nextRotation > 0) {
          setRotationSize(nextRotation);
        }
      } catch {
        // Keep defaults when config fetch fails.
      }
    };

    loadGameConfig();
  }, []);

  useEffect(() => {
    const playable = games.filter((game) => game.enabled && !game.comingSoon);
    if (playable.length === 0) {
      setDisplayedGames([]);
      return;
    }

    setDisplayedGames(pickRotationByWeight(playable, rotationSize));
  }, [games, rotationSize]);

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
    saveRecentGame(id);
    setActive(id);
    setGameKey((k) => k + 1);
  };

  const refreshRotation = () => {
    const playable = games.filter((game) => game.enabled && !game.comingSoon);
    if (playable.length === 0) return;
    setDisplayedGames(pickRotationByWeight(playable, rotationSize));
  };

  const launchRandomGame = () => {
    const playable = games.filter((game) => game.enabled && !game.comingSoon);
    if (playable.length === 0) return;

    const recent = loadRecentGames();
    const candidates = playable.filter((game) => !recent.includes(game.id));
    const pool = candidates.length > 0 ? candidates : playable;
    const picked = pickRotationByWeight(pool, 1)[0];
    if (!picked) return;

    launchGame(picked.id);
  };

  const activeMeta = games.find((g) => g.id === active);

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
          variant="green"
          bordered
          className="flex items-center gap-3 w-full sm:w-auto"
        >
          <div>
            <p className="text-xl font-black text-kumi-text inline-flex items-center gap-2">
              <CurrencyIcon size={18} />
              {wallet.coins}
            </p>
            <p className="text-xs font-bold text-kumi-muted">
              {user?.role === "admin"
                ? "Admin Kumi Dollar"
                : "Your Kumi Dollar"}
            </p>
          </div>
        </KumiCard>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <KumiButton
          size="sm"
          icon={<Shuffle className="w-4 h-4" />}
          onClick={launchRandomGame}
        >
          {isParentsMode ? "Random o'yin" : "Random o'yin 🎲"}
        </KumiButton>
        <KumiButton
          size="sm"
          variant="outline"
          icon={<RefreshCw className="w-4 h-4" />}
          onClick={refreshRotation}
        >
          {isParentsMode ? "Ro'yxatni yangilash" : "Ro'yxatni yangilash 🔄"}
        </KumiButton>
        <KumiBadge
          size="sm"
          variant="blue"
          label={`+${rewards.xp} XP · +${rewards.coins} Kumi Dollar (local)`}
        />
      </div>

      {/* Active game panel */}
      {active && activeMeta && (
        <div
          ref={activeRef}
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {displayedGames.map((game) => {
          const isActive = active === game.id;
          return (
            <div
              key={game.id}
              className={`rounded-3xl border-2 p-4 sm:p-5 transition-all duration-200 ${
                isActive
                  ? `${game.bgClass} ${game.borderClass} shadow-md`
                  : "bg-white border-black/10 hover:border-black/20 hover:shadow-sm"
              }`}
            >
              <div className="flex items-start gap-2 sm:gap-3 mb-3">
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
              </div>

              <p className="text-sm font-semibold text-kumi-muted mb-1">
                {game.description}
              </p>
              <p className={`text-xs font-extrabold ${game.accentClass} mb-4`}>
                {"📚"} {game.what}
              </p>

              <div className="flex items-center justify-between gap-2 flex-wrap">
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

      {displayedGames.length === 0 && (
        <KumiCard bordered className="text-center py-10">
          <p className="text-4xl mb-2">🎮</p>
          <p className="text-xl font-black text-kumi-text">
            Hozircha o'yin yo'q
          </p>
          <p className="text-kumi-muted font-semibold mt-1">
            Admin paneldan kamida bitta o'yinni yoqing.
          </p>
        </KumiCard>
      )}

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
