"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RefreshCw, XCircle } from "lucide-react";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";

type CountingQuestion = {
  start: number;
  step: number;
  missing: number;
  options: number[];
};

type WrongCountAnswer = {
  sequence: string;
  userAnswer: number;
  correctAnswer: number;
};

const BANK: CountingQuestion[] = [
  { start: 1, step: 1, missing: 5, options: [3, 4, 5, 6] },
  { start: 10, step: 5, missing: 25, options: [20, 25, 30, 35] },
  { start: 20, step: 10, missing: 50, options: [40, 50, 60, 70] },
  { start: 30, step: 10, missing: 70, options: [60, 70, 80, 90] },
  { start: 60, step: 10, missing: 100, options: [90, 100, 80, 70] },
  { start: 2, step: 2, missing: 12, options: [8, 10, 12, 14] },
  { start: 5, step: 5, missing: 40, options: [30, 35, 40, 45] },
];

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function buildSequence(question: CountingQuestion) {
  return Array.from({ length: 5 }).map(
    (_, index) => question.start + question.step * index,
  );
}

export function CountToHundredGame() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState<WrongCountAnswer[]>([]);
  const questions = useMemo(() => shuffle(BANK).slice(0, 5), []);

  const current = questions[index];
  const sequence = buildSequence(current);

  const restart = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
    setWrongAnswers([]);
  };

  const choose = (value: number) => {
    if (selected !== null || finished) return;
    setSelected(value);

    if (value === current.missing) {
      setScore((previous) => previous + 1);
    } else {
      const sequenceText = sequence
        .map((item, idx) => (idx === missingIndex ? "?" : String(item)))
        .join(" · ");
      setWrongAnswers((prev) => [
        ...prev,
        {
          sequence: sequenceText,
          userAnswer: value,
          correctAnswer: current.missing,
        },
      ]);
    }

    setTimeout(() => {
      if (index >= questions.length - 1) {
        setFinished(true);
        return;
      }

      setIndex((previous) => previous + 1);
      setSelected(null);
    }, 550);
  };

  const missingIndex = sequence.findIndex((value) => value === current.missing);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm font-extrabold text-kumi-muted">
        <span>
          Round {Math.min(index + 1, questions.length)} / {questions.length}
        </span>
        <span>💯 {score}</span>
      </div>

      {finished ? (
        <KumiCard variant="green" bordered className="text-center py-8">
          <p className="text-5xl mb-2">🌟</p>
          <p className="text-2xl font-black text-kumi-text">
            {score} / {questions.length}
          </p>
          <p className="text-kumi-muted font-semibold mt-1">
            1 dan 100 gacha sanash mashqi tugadi!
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
                  {idx + 1}. {item.sequence} | Siz:{" "}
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
            Qayta boshlash
          </KumiButton>
        </KumiCard>
      ) : (
        <div className="rounded-2xl border-2 border-black/10 bg-white p-4 space-y-4">
          <p className="text-lg font-black text-kumi-text text-center">
            Bo‘sh joy uchun to‘g‘ri sonni tanlang
          </p>

          <div className="flex justify-center gap-2 flex-wrap">
            {sequence.map((value, seqIndex) => (
              <span
                key={`${current.start}-${value}`}
                className="px-3 py-2 rounded-xl bg-kumi-yellow/20 border-2 border-kumi-yellow font-black text-kumi-text min-w-[56px] text-center"
              >
                {seqIndex === missingIndex ? "?" : value}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {current.options.map((option) => {
              const isSelected = selected === option;
              const isCorrect = option === current.missing;

              return (
                <button
                  key={`${current.missing}-${option}`}
                  onClick={() => choose(option)}
                  disabled={selected !== null}
                  className={`rounded-2xl border-2 px-3 py-3 font-bold transition-all ${
                    isSelected && isCorrect
                      ? "bg-kumi-green/20 border-kumi-green"
                      : isSelected && !isCorrect
                        ? "bg-kumi-coral/20 border-kumi-coral"
                        : "bg-white border-black/10 hover:border-kumi-blue"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <p className="font-bold text-kumi-text inline-flex items-center gap-2 justify-center w-full">
              {selected === current.missing ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-kumi-green-dark" />{" "}
                  To‘g‘ri!
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-kumi-coral" /> To‘g‘ri javob:{" "}
                  {current.missing}
                </>
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
