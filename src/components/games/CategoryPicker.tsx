"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, RefreshCw, XCircle } from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";

interface CategoryQuestion {
  id: number;
  word: string;
  answer: "Animal" | "Food" | "Home" | "Action" | "Color";
}

interface CategoryPickerGameProps {
  onReward?: (reward: {
    xp: number;
    coins: number;
    source: "category-pick";
  }) => void;
}

const CATEGORIES: Array<CategoryQuestion["answer"]> = [
  "Animal",
  "Food",
  "Home",
  "Action",
  "Color",
];

function shuffle<T>(arr: T[]) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function CategoryPickerGame({ onReward }: CategoryPickerGameProps) {
  const [bank, setBank] = useState<CategoryQuestion[]>([]);
  const [rounds, setRounds] = useState<CategoryQuestion[]>([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [earned, setEarned] = useState<{ xp: number; coins: number } | null>(
    null,
  );

  useEffect(() => {
    const loadBank = async () => {
      try {
        const response = await fetch(
          "/api/games/bank?gameId=category-pick&limit=40&random=1",
          {
            cache: "no-store",
          },
        );
        if (!response.ok) {
          setBank([]);
          setRounds([]);
          return;
        }
        const json = await response.json();
        const items = Array.isArray(json?.data?.items) ? json.data.items : [];
        const normalized: CategoryQuestion[] = items
          .map((item: any, index: number) => ({
            id: Number(item?.id ?? index + 1),
            word: String(item?.word ?? ""),
            answer: String(item?.answer ?? "") as CategoryQuestion["answer"],
          }))
          .filter(
            (item: CategoryQuestion) =>
              item.word &&
              CATEGORIES.includes(item.answer as CategoryQuestion["answer"]),
          );

        setBank(normalized);
        setRounds(shuffle(normalized).slice(0, 7));
      } catch {
        setBank([]);
        setRounds([]);
      } finally {
        setBankLoading(false);
      }
    };

    loadBank();
  }, []);

  const current = rounds[index];

  if (bankLoading) {
    return (
      <KumiCard bordered className="text-center py-8">
        <p className="text-kumi-muted font-semibold">Savollar yuklanmoqda...</p>
      </KumiCard>
    );
  }

  if (bank.length < 7 || rounds.length === 0 || !current) {
    return (
      <KumiCard bordered className="text-center py-8">
        <p className="text-kumi-text font-black">
          Bu o'yin uchun bazada yetarli savol yo'q
        </p>
        <p className="text-kumi-muted font-semibold mt-1">
          Kamida 7 ta `category-pick` item kiriting.
        </p>
      </KumiCard>
    );
  }

  function pickCategory(category: CategoryQuestion["answer"]) {
    if (picked || done) return;
    setPicked(category);
    const isCorrect = category === current.answer;
    if (isCorrect) setScore((value) => value + 1);

    setTimeout(() => {
      const finalScore = isCorrect ? score + 1 : score;
      if (index >= rounds.length - 1) {
        const xp = 14 + finalScore * 8;
        const coins = 7 + finalScore * 4;
        setEarned({ xp, coins });
        onReward?.({ xp, coins, source: "category-pick" });
        setDone(true);
        return;
      }
      setIndex((value) => value + 1);
      setPicked(null);
    }, 650);
  }

  function restart() {
    setIndex(0);
    setScore(0);
    setPicked(null);
    setDone(false);
    setEarned(null);
    setRounds(shuffle(bank).slice(0, 7));
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm font-extrabold text-kumi-muted">
        <span>
          Question {Math.min(index + 1, rounds.length)} / {rounds.length}
        </span>
        <span>🏆 {score} points</span>
      </div>

      {done ? (
        <KumiCard variant="green" bordered className="text-center py-8">
          <p className="text-4xl">📚</p>
          <p className="text-2xl font-black text-kumi-text mt-2">Awesome!</p>
          <p className="text-sm font-semibold text-kumi-muted">
            You scored {score} / {rounds.length}
          </p>
          {earned && (
            <p className="text-sm font-extrabold text-kumi-green-dark mt-1">
              +{earned.xp} XP · +{earned.coins} coins
            </p>
          )}
          <KumiButton
            size="sm"
            variant="outline"
            icon={<RefreshCw className="w-4 h-4" />}
            className="mt-4"
            onClick={restart}
          >
            Play Again
          </KumiButton>
        </KumiCard>
      ) : (
        <KumiCard bordered className="space-y-4">
          <p className="text-xl font-black text-kumi-text text-center">
            📚 Category Picker
          </p>
          <p className="text-sm font-semibold text-kumi-muted text-center">
            Choose the correct category for this word:
          </p>
          <p className="text-3xl font-black text-kumi-text text-center">
            {current.word}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = picked === category;
              const isCorrect = category === current.answer;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => pickCategory(category)}
                  disabled={Boolean(picked)}
                  className={`rounded-2xl border-2 px-3 py-3 text-sm font-bold transition-colors ${
                    !picked
                      ? "bg-white border-black/10 hover:border-kumi-blue"
                      : isSelected && isCorrect
                        ? "bg-kumi-green/20 border-kumi-green"
                        : isSelected && !isCorrect
                          ? "bg-kumi-coral/20 border-kumi-coral"
                          : isCorrect
                            ? "bg-kumi-green/10 border-kumi-green/40"
                            : "bg-white border-black/10 opacity-70"
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    {picked && isSelected && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-kumi-green-dark" />
                    )}
                    {picked && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-kumi-coral" />
                    )}
                    {category}
                  </span>
                </button>
              );
            })}
          </div>
        </KumiCard>
      )}
    </div>
  );
}
