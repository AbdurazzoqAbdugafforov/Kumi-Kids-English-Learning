"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Flame, RefreshCw, Timer, XCircle } from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";

type Card = {
  word: string;
  correct: string;
  options: string[];
};

const BANK: Card[] = [
  {
    word: "apple",
    correct: "an apple",
    options: ["an apple", "a car", "a dog"],
  },
  { word: "book", correct: "a book", options: ["a book", "a fish", "a star"] },
  {
    word: "chair",
    correct: "a chair",
    options: ["a chair", "a river", "a moon"],
  },
  {
    word: "teacher",
    correct: "a teacher",
    options: ["a teacher", "a cloud", "a tiger"],
  },
  {
    word: "orange",
    correct: "an orange",
    options: ["an orange", "a train", "a window"],
  },
  {
    word: "school",
    correct: "a school",
    options: ["a school", "a monkey", "a pizza"],
  },
  {
    word: "pencil",
    correct: "a pencil",
    options: ["a pencil", "a camera", "an ocean"],
  },
  {
    word: "train",
    correct: "a train",
    options: ["a train", "a dolphin", "a banana"],
  },
  {
    word: "umbrella",
    correct: "an umbrella",
    options: ["an umbrella", "a phone", "a lion"],
  },
  {
    word: "ball",
    correct: "a ball",
    options: ["a ball", "a tree", "a burger"],
  },
];

function pickQuiz(size = 7) {
  const shuffled = [...BANK].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, size);
}

export function FlashCardSprintGame() {
  const quiz = useMemo(() => pickQuiz(), []);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const current = quiz[index];

  const restart = () => {
    const next = pickQuiz();
    quiz.splice(0, quiz.length, ...next);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setFinished(false);
  };

  const choose = (option: string) => {
    if (picked || finished) return;
    setPicked(option);
    const correct = option === current.correct;
    if (correct) setScore((prev) => prev + 1);
    setTimeout(() => {
      if (index >= quiz.length - 1) {
        setFinished(true);
        return;
      }
      setIndex((prev) => prev + 1);
      setPicked(null);
    }, 600);
  };

  return (
    <div className="space-y-4">
      <KumiCard variant="yellow" bordered className="flex items-center gap-3">
        <Timer className="w-4 h-4 text-kumi-yellow-dark" />
        <div>
          <p className="text-lg font-black text-kumi-text">Flash Card Sprint</p>
          <p className="text-sm font-semibold text-kumi-muted">
            To‘g‘ri artikl bilan so‘zni tanlang. Tez va aniq!
          </p>
        </div>
      </KumiCard>

      <div className="flex items-center justify-between text-sm font-bold text-kumi-muted">
        <span>
          Savol {Math.min(index + 1, quiz.length)} / {quiz.length}
        </span>
        <span className="inline-flex items-center gap-1 text-kumi-yellow-dark">
          <Flame className="w-4 h-4" /> Ball: {score}
        </span>
      </div>

      <KumiCard bordered className="space-y-3">
        <p className="text-center text-3xl font-black text-kumi-text">
          {current.word}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {current.options.map((option) => {
            const selected = picked === option;
            const isCorrect = option === current.correct;
            return (
              <button
                key={option}
                onClick={() => choose(option)}
                disabled={Boolean(picked)}
                className={`rounded-2xl border-2 px-3 py-3 font-bold transition-all text-sm ${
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
              {score} / {quiz.length} to‘g‘ri javob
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
