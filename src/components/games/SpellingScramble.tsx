"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, XCircle, RefreshCw, Shuffle } from "lucide-react";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";

interface ScrambleWord {
  word: string;
  hint: string;
  emoji: string;
}

interface WrongSpellingAnswer {
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
}

function shuffle<T>(arr: T[]) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function scramble(word: string) {
  let result = word;
  while (result === word && word.length > 2) {
    result = shuffle(word.split("")).join("");
  }
  return result;
}

export function SpellingScrambleGame() {
  const [bank, setBank] = useState<ScrambleWord[]>([]);
  const [questions, setQuestions] = useState<
    Array<ScrambleWord & { scrambled: string }>
  >([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [finished, setFinished] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<WrongSpellingAnswer[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const makeQuestions = (items: ScrambleWord[]) =>
    shuffle(items)
      .slice(0, 6)
      .map((q) => ({ ...q, scrambled: scramble(q.word) }));

  useEffect(() => {
    const loadBank = async () => {
      try {
        const response = await fetch(
          "/api/games/bank?gameId=spelling&limit=30&random=1",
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
        const normalized: ScrambleWord[] = items
          .map((item: any) => ({
            word: String(item?.word ?? "")
              .trim()
              .toUpperCase(),
            hint: String(item?.hint ?? "").trim(),
            emoji: String(item?.emoji ?? "").trim(),
          }))
          .filter(
            (item: ScrambleWord) =>
              item.word.length >= 2 && item.hint && item.emoji,
          );

        setBank(normalized);
        setQuestions(makeQuestions(normalized));
      } catch {
        setBank([]);
        setQuestions([]);
      } finally {
        setBankLoading(false);
      }
    };

    loadBank();
  }, []);

  const current = questions[index];

  const restart = () => {
    setIndex(0);
    setScore(0);
    setInput("");
    setFeedback(null);
    setFinished(false);
    setAttempts(0);
    setWrongAnswers([]);
    setQuestions(makeQuestions(bank));
  };

  useEffect(() => {
    if (finished || feedback !== null) return;
    inputRef.current?.focus();
  }, [index, feedback, finished]);

  const reshuffle = () => {
    setInput("");
    setFeedback(null);
  };

  const submit = () => {
    if (!input.trim()) return;
    const normalized = input.trim().toUpperCase();
    const isCorrect = normalized === current.word;
    setAttempts((a) => a + 1);
    setFeedback(isCorrect ? "correct" : "wrong");

    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      setWrongAnswers((prev) => [
        ...prev,
        {
          prompt: `${current.emoji} ${current.hint}`,
          userAnswer: normalized,
          correctAnswer: current.word,
        },
      ]);
    }

    setTimeout(() => {
      if (index >= questions.length - 1) {
        setFinished(true);
      } else {
        setIndex((i) => i + 1);
        setInput("");
        setFeedback(null);
      }
    }, 800);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") submit();
  };

  const accuracy = attempts > 0 ? Math.round((score / attempts) * 100) : 0;

  if (bankLoading) {
    return (
      <KumiCard bordered className="text-center py-8">
        <p className="text-kumi-muted font-semibold">Savollar yuklanmoqda...</p>
      </KumiCard>
    );
  }

  if (bank.length < 6 || questions.length === 0 || !current) {
    return (
      <KumiCard bordered className="text-center py-8">
        <p className="text-kumi-text font-black">
          Bu o'yin uchun bazada yetarli savol yo'q
        </p>
        <p className="text-kumi-muted font-semibold mt-1">
          Kamida 6 ta `spelling` item kiriting.
        </p>
      </KumiCard>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm font-extrabold text-kumi-muted">
        <span>
          Savol {Math.min(index + 1, questions.length)} / {questions.length}
        </span>
        <span>✏️ {score} to'g'ri</span>
      </div>

      {finished ? (
        <KumiCard
          variant="green"
          bordered
          className="text-center py-8 animate-bounce-in"
        >
          <p className="text-5xl mb-3">🎉</p>
          <p className="text-2xl font-black text-kumi-text">
            {score} / {questions.length}
          </p>
          <p className="text-kumi-muted font-semibold mt-1">
            Aniqlik: {accuracy}%
          </p>
          {wrongAnswers.length > 0 && (
            <div className="mt-4 text-left rounded-2xl border border-kumi-coral/30 bg-kumi-coral/10 p-3 space-y-2">
              <p className="text-sm font-extrabold text-kumi-coral">
                Xato javoblar:
              </p>
              <div className="space-y-1.5">
                {wrongAnswers.map((item, idx) => (
                  <div
                    key={`${item.correctAnswer}-${idx}`}
                    className="text-xs font-semibold text-kumi-text"
                  >
                    <p>
                      {idx + 1}. {item.prompt}
                    </p>
                    <p>
                      Siz:{" "}
                      <span className="font-black">
                        {item.userAnswer || "(bo'sh)"}
                      </span>{" "}
                      · To'g'ri:{" "}
                      <span className="font-black">{item.correctAnswer}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          <KumiButton
            className="mt-5"
            size="sm"
            variant="outline"
            icon={<RefreshCw className="w-4 h-4" />}
            onClick={restart}
          >
            Yana o'yna
          </KumiButton>
        </KumiCard>
      ) : (
        <div className="rounded-2xl border-2 border-black/10 bg-white p-5 space-y-5">
          {/* emoji + hint */}
          <div className="text-center space-y-1">
            <p className="text-5xl">{current.emoji}</p>
            <p className="text-sm font-semibold text-kumi-muted mt-1">
              {current.hint}
            </p>
          </div>

          {/* scrambled letters */}
          <div className="flex justify-center gap-2 flex-wrap">
            {current.scrambled.split("").map((letter, i) => (
              <span
                key={i}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-kumi-blue/10 border-2 border-kumi-blue/30 text-lg font-black text-kumi-blue-dark"
              >
                {letter}
              </span>
            ))}
          </div>

          {/* input */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value.toUpperCase())}
                onKeyDown={handleKey}
                placeholder="Bu harflardan so'z yoz..."
                maxLength={current.word.length + 2}
                disabled={feedback !== null}
                className="flex-1 rounded-2xl border-2 border-black/10 px-4 py-3 font-bold text-kumi-text uppercase tracking-widest outline-none focus:border-kumi-blue transition-colors"
              />
              <button
                onClick={reshuffle}
                disabled={feedback !== null}
                className="p-3 rounded-2xl border-2 border-black/10 hover:border-kumi-blue transition-colors"
                title="Harflarni aralashtirib ko'rsatish"
              >
                <Shuffle className="w-5 h-5 text-kumi-muted" />
              </button>
            </div>

            <KumiButton
              fullWidth
              onClick={submit}
              disabled={!input.trim() || feedback !== null}
            >
              Tekshir
            </KumiButton>
          </div>

          {/* feedback */}
          {feedback && (
            <p className="font-bold text-kumi-text inline-flex items-center gap-2 justify-center w-full">
              {feedback === "correct" ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-kumi-green-dark" />{" "}
                  To'g'ri! 🎉
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-kumi-coral" /> To'g'ri javob:{" "}
                  <span className="font-black">{current.word}</span>
                </>
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
