"use client";

import { useEffect, useState } from "react";
import {
  Music2,
  RefreshCw,
  Volume2,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";

type RhymeQuestion = {
  base: string;
  correct: string;
  options: string[];
};

function shuffle<T>(arr: T[]) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function RhymeMatchGame() {
  const [bank, setBank] = useState<RhymeQuestion[]>([]);
  const [questions, setQuestions] = useState<RhymeQuestion[]>([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState("");
  const [finished, setFinished] = useState(false);
  const current = questions[index];

  useEffect(() => {
    const loadBank = async () => {
      try {
        const response = await fetch(
          "/api/games/bank?gameId=rhyme-match&limit=30&random=1",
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
        const normalized: RhymeQuestion[] = items
          .map((item: any) => ({
            base: String(item?.base ?? "").trim(),
            correct: String(item?.correct ?? "").trim(),
            options: Array.isArray(item?.options)
              ? item.options.map((option: unknown) => String(option))
              : [],
          }))
          .filter(
            (item: RhymeQuestion) =>
              item.base &&
              item.correct &&
              item.options.length >= 2 &&
              item.options.includes(item.correct),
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

  const pick = (option: string) => {
    if (picked || finished) return;
    setPicked(option);
    const correct = option === current.correct;
    if (correct) setScore((prev) => prev + 1);
    setTimeout(() => {
      if (index >= questions.length - 1) {
        setFinished(true);
        return;
      }
      setIndex((prev) => prev + 1);
      setPicked("");
    }, 550);
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setPicked("");
    setFinished(false);
    setQuestions(shuffle(bank).slice(0, 5));
  };

  if (bankLoading) {
    return (
      <KumiCard bordered className="text-center py-8">
        <p className="text-kumi-muted font-semibold">Savollar yuklanmoqda...</p>
      </KumiCard>
    );
  }

  if (bank.length < 5 || questions.length === 0 || !current) {
    return (
      <KumiCard bordered className="text-center py-8">
        <p className="text-kumi-text font-black">
          Bu o'yin uchun bazada yetarli savol yo'q
        </p>
        <p className="text-kumi-muted font-semibold mt-1">
          Kamida 5 ta `rhyme-match` item kiriting.
        </p>
      </KumiCard>
    );
  }

  return (
    <div className="space-y-4">
      <KumiCard variant="blue" bordered className="flex items-center gap-3">
        <Music2 className="w-4 h-4 text-kumi-blue-dark" />
        <div>
          <p className="text-lg font-black text-kumi-text">Rhyme Match</p>
          <p className="text-sm font-semibold text-kumi-muted">
            Qaysi so‘z ohangdosh? Mos juftlikni tanlang.
          </p>
        </div>
      </KumiCard>

      <div className="flex items-center justify-between text-sm font-bold text-kumi-muted">
        <span>
          Savol {Math.min(index + 1, questions.length)} / {questions.length}
        </span>
        <span className="inline-flex items-center gap-1 text-kumi-blue-dark">
          <Volume2 className="w-4 h-4" /> Ball: {score}
        </span>
      </div>

      <KumiCard bordered className="space-y-3">
        <p className="text-center text-3xl font-black text-kumi-text">
          {current.base}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {current.options.map((option) => {
            const selected = picked === option;
            const isCorrect = option === current.correct;
            return (
              <button
                key={option}
                onClick={() => pick(option)}
                disabled={Boolean(picked)}
                className={`rounded-2xl border-2 px-3 py-3 font-bold transition-all text-sm ${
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
          <p className="text-center font-bold text-kumi-text flex items-center justify-center gap-2">
            {picked === current.correct ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-kumi-green-dark" />{" "}
                To‘g‘ri!
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-kumi-coral" /> To‘g‘ri javob:{" "}
                {current.correct}
              </>
            )}
          </p>
        )}
      </KumiCard>

      {finished && (
        <KumiCard
          variant="green"
          bordered
          className="flex items-center justify-between gap-3"
        >
          <div>
            <p className="text-lg font-black text-kumi-text">Natija</p>
            <p className="text-sm font-semibold text-kumi-muted">
              {score} / {questions.length} to‘g‘ri javob
            </p>
          </div>
          <KumiButton
            size="sm"
            variant="outline"
            icon={<RefreshCw className="w-4 h-4" />}
            onClick={restart}
          >
            Qayta boshlash
          </KumiButton>
        </KumiCard>
      )}
    </div>
  );
}
