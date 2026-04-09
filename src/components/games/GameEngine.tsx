"use client";

import { useState, useEffect } from "react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { Loader2, Coins as CoinIcon, Star as XPIcon } from "lucide-react";

type GameType = "quiz" | "match" | "typing" | "grammar";

interface GameItem {
  _id: string;
  type: GameType;
  question: string;
  options: string[];
  answer: string;
}

export function GameEngine({
  type,
  goBack,
}: {
  type: GameType;
  goBack: () => void;
}) {
  const [item, setItem] = useState<GameItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    xp?: number;
    coins?: number;
    answer: string;
  } | null>(null);

  const fetchGame = async () => {
    setLoading(true);
    setFeedback(null);
    setAnswer("");
    try {
      const res = await fetch(`/api/games/fetch?type=${type}`);
      if (res.ok) {
        const data = await res.json();
        setItem(data);
      }
    } catch (e) {}
    setLoading(false);
  };

  useEffect(() => {
    fetchGame();
  }, [type]);

  const handleSubmit = async (selectedAnswer: string) => {
    if (!item || feedback) return;
    try {
      const res = await fetch("/api/games/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item._id, answer: selectedAnswer }),
      });
      if (res.ok) {
        const data = await res.json();
        setFeedback(data);
      }
    } catch (e) {}
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="w-10 h-10 animate-spin text-kumi-blue" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="text-center py-10">
        <p>No games available right now!</p>
        <KumiButton onClick={goBack} className="mt-4" variant="secondary">
          Go Back
        </KumiButton>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-slide-up pb-10">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border-2 border-slate-100">
        <KumiButton
          onClick={goBack}
          variant="secondary"
          size="sm"
          className="flex items-center gap-2"
        >
          ← Back
        </KumiButton>
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
            <span className="font-bold capitalize text-lg tracking-wide">
              {type} Mission
            </span>
          </div>
        </div>
      </div>

      <KumiCard bordered className="p-8 text-center space-y-8 shadow-sm">
        <h2 className="text-3xl font-black text-slate-800 leading-snug">
          {item.question}
        </h2>

        {/* Options based on type */}
        {["quiz", "match", "grammar"].includes(item.type) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {item.options.map((opt, i) => {
              let btnVariant: any = "secondary";
              if (feedback) {
                if (opt.toLowerCase() === item.answer.toLowerCase()) {
                  btnVariant = "primary"; // highlight correct
                } else if (opt === answer) {
                  btnVariant = "danger"; // highlight wrong selected
                } else {
                  btnVariant = "outline";
                }
              }

              return (
                <KumiButton
                  key={i}
                  variant={btnVariant}
                  onClick={() => {
                    setAnswer(opt);
                    handleSubmit(opt);
                  }}
                  disabled={!!feedback}
                  className={`w-full text-xl py-6 rounded-2xl transition-all duration-200 ${!feedback ? "hover:-translate-y-1 hover:shadow-md" : ""}`}
                >
                  {opt}
                </KumiButton>
              );
            })}
          </div>
        )}

        {/* Typing type */}
        {item.type === "typing" && (
          <div className="flex flex-col gap-4 max-w-md mx-auto">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={!!feedback}
              onKeyDown={(e) => {
                if (e.key === "Enter" && answer) handleSubmit(answer);
              }}
              className="w-full rounded-2xl border-4 border-slate-200 p-4 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 outline-none text-2xl text-center font-bold text-slate-700 transition-all"
              placeholder="Type here..."
            />
            <KumiButton
              disabled={!!feedback || !answer}
              onClick={() => handleSubmit(answer)}
              className="py-4 text-xl"
            >
              Submit Answer
            </KumiButton>
          </div>
        )}
      </KumiCard>

      {/* Feedback section */}
      {feedback && (
        <div
          className={`p-8 rounded-3xl border-4 shadow-lg text-center font-bold animate-bounce-short ${
            feedback.correct
              ? "bg-green-50 border-green-400 text-green-800"
              : "bg-red-50 border-red-400 text-red-800"
          }`}
        >
          <div className="text-4xl mb-4">
            {feedback.correct ? "🎉 Brilliant! 🎉" : "Oops! 😅"}
          </div>
          <p className="mb-4 text-2xl font-black">
            {feedback.correct ? (
              "You got it right!"
            ) : (
              <span className="text-red-600 block text-lg font-bold mt-2">
                Correct answer:{" "}
                <span className="bg-red-100 px-3 py-1 rounded-lg">
                  "{feedback.answer}"
                </span>
              </span>
            )}
          </p>

          {feedback.correct && (
            <div className="flex items-center justify-center gap-6 mt-6 mb-6">
              <div className="flex flex-col items-center bg-white px-6 py-3 rounded-2xl shadow-sm border-2 border-green-100">
                <span className="flex items-center text-blue-500 font-black text-2xl">
                  <XPIcon className="w-8 h-8 mr-2 fill-current" /> +
                  {feedback.xp}
                </span>
                <span className="text-sm text-slate-400 uppercase tracking-widest mt-1">
                  XP Points
                </span>
              </div>
              <div className="flex flex-col items-center bg-white px-6 py-3 rounded-2xl shadow-sm border-2 border-green-100">
                <span className="flex items-center text-yellow-500 font-black text-2xl">
                  <CoinIcon className="w-8 h-8 mr-2 text-yellow-400 fill-yellow-400" />{" "}
                  +{feedback.coins}
                </span>
                <span className="text-sm text-slate-400 uppercase tracking-widest mt-1">
                  Coins
                </span>
              </div>
            </div>
          )}

          <KumiButton
            onClick={fetchGame}
            className="mt-4 px-12 py-4 text-xl"
            variant={feedback.correct ? "primary" : "danger"}
          >
            Play Next
          </KumiButton>
        </div>
      )}
    </div>
  );
}
