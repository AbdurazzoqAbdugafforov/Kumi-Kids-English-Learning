"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, XCircle, RefreshCw } from "lucide-react";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";

type MissingWordQuestion = {
  sentence: string;
  answer: string;
  options: string[];
};

type WrongMissingWord = {
  sentence: string;
  userAnswer: string;
  correctAnswer: string;
};

interface MissingWordGameProps {
  onReward?: (reward: {
    xp: number;
    coins: number;
    source: "missing-word";
  }) => void;
}

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

export function MissingWordGame({ onReward }: MissingWordGameProps) {
  const [bank, setBank] = useState<MissingWordQuestion[]>([]);
  const [questions, setQuestions] = useState<MissingWordQuestion[]>([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState("");
  const [finished, setFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState<WrongMissingWord[]>([]);
  const [earned, setEarned] = useState<{ xp: number; coins: number } | null>(
    null,
  );
  const current = questions[index];

  useEffect(() => {
    const loadBank = async () => {
      try {
        const response = await fetch(
          "/api/games/bank?gameId=missing-word&limit=30&random=1",
          {
            cache: "no-store",
          },
        );
        if (!response.ok) {
          setBank([]);
          setQuestions([]);
          return;
        }
        const json = await response.json();
        const items = Array.isArray(json?.data?.items) ? json.data.items : [];
        const normalized: MissingWordQuestion[] = items
          .map((item: any) => ({
            sentence: String(item?.sentence ?? ""),
            answer: String(item?.answer ?? ""),
            options: Array.isArray(item?.options)
              ? item.options.map((option: unknown) => String(option))
              : [],
          }))
          .filter(
            (item: MissingWordQuestion) =>
              item.sentence && item.answer && item.options.length >= 2,
          );

        setBank(normalized);
        setQuestions(shuffle(normalized).slice(0, 5));
      } catch {
        setBank([]);
        setQuestions([]);
      } finally {
        setBankLoading(false);
      }
    };

    loadBank();
  }, []);

  const restart = () => {
    setIndex(0);
    setScore(0);
    setPicked("");
    setFinished(false);
    setWrongAnswers([]);
    setEarned(null);
    setQuestions(shuffle(bank).slice(0, 5));
  };

  const giveReward = (finalScore: number) => {
    const xp = 16 + finalScore * 9;
    const coins = 8 + finalScore * 5;
    setEarned({ xp, coins });
    onReward?.({ xp, coins, source: "missing-word" });
  };

  const chooseAnswer = (option: string) => {
    if (picked || finished) return;
    setPicked(option);

    const isCorrect = option === current.answer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    } else {
      setWrongAnswers((prev) => [
        ...prev,
        {
          sentence: current.sentence,
          userAnswer: option,
          correctAnswer: current.answer,
        },
      ]);
    }

    setTimeout(() => {
      const finalScore = isCorrect ? score + 1 : score;
      if (index >= questions.length - 1) {
        giveReward(finalScore);
        setFinished(true);
        return;
      }

      setIndex((prev) => prev + 1);
      setPicked("");
    }, 550);
  };

  return (
    <div className="space-y-4">
      {bankLoading ? (
        <KumiCard bordered className="text-center py-8">
          <p className="text-kumi-muted font-semibold">
            Savollar yuklanmoqda...
          </p>
        </KumiCard>
      ) : bank.length < 5 || questions.length === 0 || !current ? (
        <KumiCard bordered className="text-center py-8">
          <p className="text-kumi-text font-black">
            Bu o'yin uchun bazada yetarli savol yo'q
          </p>
          <p className="text-kumi-muted font-semibold mt-1">
            Kamida 5 ta `missing-word` item kiriting.
          </p>
        </KumiCard>
      ) : (
        <>
          <div className="flex items-center justify-between text-sm font-extrabold text-kumi-muted">
            <span>
              Savol {Math.min(index + 1, questions.length)} / {questions.length}
            </span>
            <span>🧩 {score}</span>
          </div>

          {finished ? (
            <KumiCard variant="green" bordered className="text-center py-8">
              <p className="text-5xl mb-2">🎉</p>
              <p className="text-2xl font-black text-kumi-text">
                {score} / {questions.length}
              </p>
              <p className="text-kumi-muted font-semibold mt-1">
                Missing Word tugadi!
              </p>
              {earned && (
                <p className="text-sm font-extrabold text-kumi-green-dark mt-1">
                  +{earned.xp} XP · +{earned.coins} coins
                </p>
              )}

              {wrongAnswers.length > 0 && (
                <div className="mt-4 text-left rounded-2xl border border-kumi-coral/30 bg-kumi-coral/10 p-3 space-y-1.5">
                  <p className="text-sm font-extrabold text-kumi-coral">
                    Xato javoblar:
                  </p>
                  {wrongAnswers.map((item, idx) => (
                    <p
                      key={`${item.correctAnswer}-${idx}`}
                      className="text-xs font-semibold text-kumi-text"
                    >
                      {idx + 1}. {item.sentence} | Siz:{" "}
                      <span className="font-black">{item.userAnswer}</span> ·
                      To'g'ri:{" "}
                      <span className="font-black">{item.correctAnswer}</span>
                    </p>
                  ))}
                </div>
              )}

              <KumiButton
                className="mt-4"
                size="sm"
                variant="outline"
                icon={<RefreshCw className="w-4 h-4" />}
                onClick={restart}
              >
                Yana o'yna
              </KumiButton>
            </KumiCard>
          ) : (
            <div className="rounded-2xl border-2 border-black/10 bg-white p-5 space-y-4">
              <p className="text-lg font-black text-kumi-text text-center">
                Bo'sh joy uchun to'g'ri so'zni tanlang
              </p>

              <p className="text-center text-kumi-text font-extrabold text-xl bg-kumi-blue/10 border-2 border-kumi-blue/20 rounded-2xl py-4 px-3">
                {current.sentence}
              </p>

              <div className="grid grid-cols-2 gap-2">
                {current.options.map((option) => {
                  const selected = picked === option;
                  const isCorrect = option === current.answer;

                  return (
                    <button
                      key={`${current.sentence}-${option}`}
                      onClick={() => chooseAnswer(option)}
                      disabled={Boolean(picked)}
                      className={`rounded-2xl border-2 px-3 py-3 font-bold transition-all ${
                        selected && isCorrect
                          ? "bg-kumi-green/20 border-kumi-green"
                          : selected && !isCorrect
                            ? "bg-kumi-coral/20 border-kumi-coral"
                            : "bg-white border-black/10 hover:border-kumi-blue"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {picked && (
                <p className="font-bold text-kumi-text inline-flex items-center gap-2 justify-center w-full">
                  {picked === current.answer ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-kumi-green-dark" />
                      To'g'ri!
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-kumi-coral" /> To'g'ri
                      javob: {current.answer}
                    </>
                  )}
                </p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
