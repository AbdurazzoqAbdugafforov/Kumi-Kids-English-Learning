"use client";

import { useState, useEffect, useCallback } from "react";
import { CheckCircle2, XCircle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";

interface WordPair {
  id: number;
  word: string;
  match: string;
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

type MatchState = "idle" | "selected" | "correct" | "wrong";

interface TileState {
  id: number;
  text: string;
  side: "left" | "right";
  matched: boolean;
  state: MatchState;
}

export function WordMatchGame() {
  const [wordBank, setWordBank] = useState<WordPair[]>([]);
  const [bankLoading, setBankLoading] = useState(true);
  const [pairs, setPairs] = useState<WordPair[]>([]);
  const [leftTiles, setLeftTiles] = useState<TileState[]>([]);
  const [rightTiles, setRightTiles] = useState<TileState[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [selectedRight, setSelectedRight] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [finished, setFinished] = useState(false);

  const initGame = useCallback(() => {
    if (wordBank.length < 5) {
      setPairs([]);
      setLeftTiles([]);
      setRightTiles([]);
      setSelectedLeft(null);
      setSelectedRight(null);
      setScore(0);
      setMoves(0);
      setFinished(false);
      return;
    }

    const chosen = shuffle(wordBank).slice(0, 5);
    setPairs(chosen);
    setLeftTiles(
      shuffle(chosen).map((p) => ({
        id: p.id,
        text: p.word,
        side: "left",
        matched: false,
        state: "idle",
      })),
    );
    setRightTiles(
      shuffle(chosen).map((p) => ({
        id: p.id,
        text: p.match,
        side: "right",
        matched: false,
        state: "idle",
      })),
    );
    setSelectedLeft(null);
    setSelectedRight(null);
    setScore(0);
    setMoves(0);
    setFinished(false);
  }, [wordBank]);

  useEffect(() => {
    const loadBank = async () => {
      try {
        const response = await fetch(
          "/api/games/bank?gameId=word-match&limit=30&random=1",
          {
            cache: "no-store",
          },
        );
        if (!response.ok) {
          setWordBank([]);
          return;
        }
        const json = await response.json();
        const items = Array.isArray(json?.data?.items) ? json.data.items : [];
        const normalized: WordPair[] = items
          .map((item: any, index: number) => ({
            id: Number(item?.id ?? index + 1),
            word: String(item?.word ?? ""),
            match: String(item?.match ?? ""),
          }))
          .filter((item: WordPair) => item.word && item.match);

        setWordBank(normalized);
      } catch {
        setWordBank([]);
      } finally {
        setBankLoading(false);
      }
    };

    loadBank();
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const flashAndReset = (correct: boolean, leftId: number, rightId: number) => {
    const st: MatchState = correct ? "correct" : "wrong";
    setLeftTiles((prev) =>
      prev.map((t) => (t.id === leftId ? { ...t, state: st } : t)),
    );
    setRightTiles((prev) =>
      prev.map((t) => (t.id === rightId ? { ...t, state: st } : t)),
    );

    setTimeout(() => {
      if (correct) {
        setLeftTiles((prev) =>
          prev.map((t) =>
            t.id === leftId ? { ...t, matched: true, state: "idle" } : t,
          ),
        );
        setRightTiles((prev) =>
          prev.map((t) =>
            t.id === rightId ? { ...t, matched: true, state: "idle" } : t,
          ),
        );
        setScore((s) => s + 1);
      } else {
        setLeftTiles((prev) =>
          prev.map((t) => (t.id === leftId ? { ...t, state: "idle" } : t)),
        );
        setRightTiles((prev) =>
          prev.map((t) => (t.id === rightId ? { ...t, state: "idle" } : t)),
        );
      }
      setSelectedLeft(null);
      setSelectedRight(null);
    }, 700);
  };

  const handleLeftClick = (id: number) => {
    if (leftTiles.find((t) => t.id === id)?.matched) return;
    setSelectedLeft(id);
    setLeftTiles((prev) =>
      prev.map((t) => ({
        ...t,
        state:
          t.id === id ? "selected" : t.state === "selected" ? "idle" : t.state,
      })),
    );
    if (selectedRight !== null) {
      setMoves((m) => m + 1);
      flashAndReset(id === selectedRight, id, selectedRight);
    }
  };

  const handleRightClick = (id: number) => {
    if (rightTiles.find((t) => t.id === id)?.matched) return;
    setSelectedRight(id);
    setRightTiles((prev) =>
      prev.map((t) => ({
        ...t,
        state:
          t.id === id ? "selected" : t.state === "selected" ? "idle" : t.state,
      })),
    );
    if (selectedLeft !== null) {
      setMoves((m) => m + 1);
      flashAndReset(selectedLeft === id, selectedLeft, id);
    }
  };

  useEffect(() => {
    if (score > 0 && score === pairs.length) setFinished(true);
  }, [score, pairs.length]);

  const tileClass = (t: TileState) =>
    cn(
      "w-full py-3 px-4 rounded-2xl border-2 font-bold text-sm text-center transition-all duration-150 select-none",
      t.matched &&
        "opacity-40 cursor-default border-kumi-green bg-kumi-green/10 line-through",
      !t.matched &&
        t.state === "idle" &&
        "bg-white border-black/10 hover:border-kumi-yellow cursor-pointer active:scale-95",
      !t.matched &&
        t.state === "selected" &&
        "bg-kumi-yellow/20 border-kumi-yellow border-b-4 border-b-kumi-yellow-dark cursor-pointer",
      !t.matched &&
        t.state === "correct" &&
        "bg-kumi-green/30 border-kumi-green",
      !t.matched &&
        t.state === "wrong" &&
        "bg-kumi-coral/30 border-kumi-coral animate-wiggle",
    );

  return (
    <div className="space-y-4">
      {bankLoading ? (
        <KumiCard bordered className="text-center py-8">
          <p className="text-kumi-muted font-semibold">
            Savollar yuklanmoqda...
          </p>
        </KumiCard>
      ) : wordBank.length < 5 ? (
        <KumiCard bordered className="text-center py-8">
          <p className="text-kumi-text font-black">
            Bu o'yin uchun bazada yetarli savol yo'q
          </p>
          <p className="text-kumi-muted font-semibold mt-1">
            Kamida 5 ta `word-match` item kiriting.
          </p>
        </KumiCard>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <span className="font-extrabold text-kumi-text">
                ✅ {score}/{pairs.length}
              </span>
              <span className="font-bold text-kumi-muted">Moves: {moves}</span>
            </div>
            <KumiButton
              size="sm"
              variant="outline"
              icon={<RefreshCw className="w-4 h-4" />}
              onClick={initGame}
            >
              New Game
            </KumiButton>
          </div>

          {finished ? (
            <KumiCard
              variant="green"
              bordered
              className="text-center py-8 animate-bounce-in"
            >
              <div className="text-5xl mb-2">🎉</div>
              <p className="text-2xl font-black text-kumi-text">
                Perfect Match!
              </p>
              <p className="text-kumi-muted font-semibold mt-1">
                Completed in {moves} moves
              </p>
              <KumiButton className="mt-4" onClick={initGame}>
                Play Again
              </KumiButton>
            </KumiCard>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide text-center mb-2">
                  Words
                </p>
                {leftTiles.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleLeftClick(t.id)}
                    className={tileClass(t)}
                    disabled={t.matched}
                  >
                    {t.text}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                <p className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide text-center mb-2">
                  Meanings
                </p>
                {rightTiles.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleRightClick(t.id)}
                    className={tileClass(t)}
                    disabled={t.matched}
                  >
                    {t.text}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
