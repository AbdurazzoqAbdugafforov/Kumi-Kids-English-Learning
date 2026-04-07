"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, XCircle, RefreshCw } from "lucide-react";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";

type AnimalQuestion = {
  emoji: string;
  answer: string;
  options: string[];
};

type WrongAnimalAnswer = {
  emoji: string;
  userAnswer: string;
  correctAnswer: string;
};

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

export function AnimalGuessGame() {
  const [bank, setBank] = useState<AnimalQuestion[]>([]);
  const [questions, setQuestions] = useState<AnimalQuestion[]>([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState("");
  const [finished, setFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState<WrongAnimalAnswer[]>([]);

  useEffect(() => {
    const loadBank = async () => {
      try {
        const response = await fetch(
          "/api/games/bank?gameId=animal-guess&limit=30&random=1",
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
        const normalized: AnimalQuestion[] = items
          .map((item: any) => ({
            emoji: String(item?.emoji ?? ""),
            answer: String(item?.answer ?? ""),
            options: Array.isArray(item?.options)
              ? item.options.map((option: unknown) => String(option))
              : [],
          }))
          .filter(
            (item: { emoji: string; answer: string; options: string[] }) =>
              item.emoji && item.answer && item.options.length >= 2,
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

  const current = questions[questionIndex];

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
          Kamida 5 ta `animal-guess` item kiriting.
        </p>
      </KumiCard>
    );
  }

  const restart = () => {
    setQuestionIndex(0);
    setScore(0);
    setPicked("");
    setFinished(false);
    setWrongAnswers([]);
    setQuestions(shuffle(bank).slice(0, 5));
  };

  const chooseAnswer = (option: string) => {
    if (picked || finished) return;
    setPicked(option);

    const correct = option === current.answer;
    if (correct) {
      setScore((previous) => previous + 1);
    } else {
      setWrongAnswers((prev) => [
        ...prev,
        {
          emoji: current.emoji,
          userAnswer: option,
          correctAnswer: current.answer,
        },
      ]);
    }

    setTimeout(() => {
      if (questionIndex >= questions.length - 1) {
        setFinished(true);
        return;
      }

      setQuestionIndex((previous) => previous + 1);
      setPicked("");
    }, 550);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm font-extrabold text-kumi-muted">
        <span>
          Savol {Math.min(questionIndex + 1, questions.length)} /{" "}
          {questions.length}
        </span>
        <span>⭐ {score}</span>
      </div>

      {finished ? (
        <KumiCard variant="green" bordered className="text-center py-8">
          <p className="text-5xl mb-2">🎉</p>
          <p className="text-2xl font-black text-kumi-text">
            {score} / {questions.length}
          </p>
          <p className="text-kumi-muted font-semibold mt-1">
            Animal quiz tugadi!
          </p>
          {wrongAnswers.length > 0 && (
            <div className="mt-4 text-left rounded-2xl border border-kumi-coral/30 bg-kumi-coral/10 p-3 space-y-1.5">
              <p className="text-sm font-extrabold text-kumi-coral">
                Xato javoblar:
              </p>
              {wrongAnswers.map((item, idx) => (
                <p
                  key={`${item.emoji}-${idx}`}
                  className="text-xs font-semibold text-kumi-text"
                >
                  {idx + 1}. {item.emoji} Siz:{" "}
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
            Yana o‘yna
          </KumiButton>
        </KumiCard>
      ) : (
        <div className="rounded-2xl border-2 border-black/10 bg-white px-4 py-5 text-center space-y-4">
          <p className="text-6xl">{current.emoji}</p>
          <p className="text-xl font-black text-kumi-text">Bu qaysi hayvon?</p>

          <div className="grid grid-cols-2 gap-2">
            {current.options.map((option) => {
              const selected = picked === option;
              const isCorrect = option === current.answer;

              return (
                <button
                  key={`${current.answer}-${option}`}
                  onClick={() => chooseAnswer(option)}
                  disabled={Boolean(picked)}
                  className={`rounded-2xl border-2 px-3 py-3 font-bold transition-all ${
                    selected && isCorrect
                      ? "bg-kumi-green/20 border-kumi-green"
                      : selected && !isCorrect
                        ? "bg-kumi-coral/20 border-kumi-coral"
                        : "bg-white border-black/10 hover:border-kumi-yellow"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {picked && (
            <p className="font-bold text-kumi-text inline-flex items-center gap-2 justify-center">
              {picked === current.answer ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-kumi-green-dark" />{" "}
                  To‘g‘ri!
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-kumi-coral" /> To‘g‘ri javob:{" "}
                  {current.answer}
                </>
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
