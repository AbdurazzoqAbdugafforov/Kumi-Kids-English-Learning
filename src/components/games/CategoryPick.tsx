"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, XCircle, RefreshCw } from "lucide-react";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";

type CategoryQuestion = {
  category: string;
  answer: string;
  options: string[];
};

type WrongCategoryAnswer = {
  category: string;
  userAnswer: string;
  correctAnswer: string;
};

const BANK: CategoryQuestion[] = [
  {
    category: "Fruits",
    answer: "banana",
    options: ["banana", "car", "chair", "pencil"],
  },
  {
    category: "Animals",
    answer: "rabbit",
    options: ["rabbit", "table", "spoon", "window"],
  },
  {
    category: "Colors",
    answer: "blue",
    options: ["blue", "apple", "teacher", "bottle"],
  },
  {
    category: "School things",
    answer: "notebook",
    options: ["notebook", "zebra", "milk", "cloud"],
  },
  {
    category: "Body parts",
    answer: "shoulder",
    options: ["shoulder", "kitchen", "rocket", "garden"],
  },
  {
    category: "Transport",
    answer: "bus",
    options: ["bus", "grape", "doctor", "blanket"],
  },
  {
    category: "Weather words",
    answer: "rain",
    options: ["rain", "paper", "shoe", "window"],
  },
];

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

export function CategoryPickGame() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState("");
  const [finished, setFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState<WrongCategoryAnswer[]>([]);

  const questions = useMemo(
    () =>
      shuffle(BANK)
        .slice(0, 5)
        .map((q) => ({ ...q, options: shuffle(q.options) })),
    [],
  );
  const current = questions[index];

  const restart = () => {
    setIndex(0);
    setScore(0);
    setPicked("");
    setFinished(false);
    setWrongAnswers([]);
  };

  const chooseAnswer = (option: string) => {
    if (picked || finished) return;
    setPicked(option);

    if (option === current.answer) {
      setScore((prev) => prev + 1);
    } else {
      setWrongAnswers((prev) => [
        ...prev,
        {
          category: current.category,
          userAnswer: option,
          correctAnswer: current.answer,
        },
      ]);
    }

    setTimeout(() => {
      if (index >= questions.length - 1) {
        setFinished(true);
        return;
      }

      setIndex((prev) => prev + 1);
      setPicked("");
    }, 550);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm font-extrabold text-kumi-muted">
        <span>
          Round {Math.min(index + 1, questions.length)} / {questions.length}
        </span>
        <span>📚 {score}</span>
      </div>

      {finished ? (
        <KumiCard variant="green" bordered className="text-center py-8">
          <p className="text-5xl mb-2">🏁</p>
          <p className="text-2xl font-black text-kumi-text">
            {score} / {questions.length}
          </p>
          <p className="text-kumi-muted font-semibold mt-1">
            Category Picker tugadi!
          </p>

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
                  {idx + 1}. Category: {item.category} | Siz:{" "}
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
            Qayta o'yna
          </KumiButton>
        </KumiCard>
      ) : (
        <div className="rounded-2xl border-2 border-black/10 bg-white p-5 space-y-4">
          <p className="text-lg font-black text-kumi-text text-center">
            To'g'ri so'zni toping
          </p>

          <div className="text-center bg-kumi-yellow/20 border-2 border-kumi-yellow rounded-2xl py-4">
            <p className="text-xs font-bold text-kumi-muted uppercase">
              Category
            </p>
            <p className="text-2xl font-black text-kumi-text">
              {current.category}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {current.options.map((option) => {
              const selected = picked === option;
              const isCorrect = option === current.answer;

              return (
                <button
                  key={`${current.category}-${option}`}
                  onClick={() => chooseAnswer(option)}
                  disabled={Boolean(picked)}
                  className={`rounded-2xl border-2 px-3 py-3 font-bold capitalize transition-all ${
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
            <p className="font-bold text-kumi-text inline-flex items-center gap-2 justify-center w-full">
              {picked === current.answer ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-kumi-green-dark" />
                  Zo'r!
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-kumi-coral" /> To'g'ri javob:{" "}
                  <span className="font-black">{current.answer}</span>
                </>
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
