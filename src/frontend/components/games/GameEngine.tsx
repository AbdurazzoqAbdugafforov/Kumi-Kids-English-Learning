"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { ProgressBar } from "@/frontend/components/ui/ProgressBar";
import { Trophy, Zap, Headphones, Check, X } from "lucide-react";

interface GameEngineProps {
  gameType: "quiz" | "match" | "translate" | "listen";
  title: string;
}

interface GameQuestionItem {
  _id: string;
  type?: "quiz" | "match" | "translate" | "listen";
  question: string;
  options: string[];
  answer?: string;
  audioText?: string;
}

export function GameEngine({ gameType, title }: GameEngineProps) {
  const [item, setItem] = useState<GameQuestionItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(
    null,
  );
  const [answer, setAnswer] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [processing, setProcessing] = useState(false);
  const nextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadQuestion = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    setFeedback(null);
    setAnswer("");
    setCorrectAnswer("");
    try {
      const res = await fetch(`/api/games/fetch?type=${gameType}`);
      if (res.ok) {
        const data = (await res.json()) as GameQuestionItem;
        setItem(data);
      } else {
        const data = await res.json().catch(() => ({}));
        setItem(null);
        setLoadError(
          data.error ||
            "Hozircha bu o'yin uchun savollar bazada yo'q. Admin paneldan qo'shing.",
        );
      }
    } catch {
      setItem(null);
      setLoadError("Server bilan bog'lanishda xatolik yuz berdi.");
    }
    setLoading(false);
  }, [gameType]);

  useEffect(() => {
    loadQuestion();
    return () => {
      if (nextTimerRef.current) {
        clearTimeout(nextTimerRef.current);
        nextTimerRef.current = null;
      }
    };
  }, [loadQuestion]);

  const speak = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window && text) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSubmit = async (selectedOpt: string) => {
    if (processing || feedback || !item) return;
    setProcessing(true);
    setAnswer(selectedOpt);

    let isCorrect = false;
    let resolvedAnswer = item.answer || "";

    if (item._id) {
      try {
        const res = await fetch("/api/games/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: item._id, answer: selectedOpt }),
        });
        if (res.ok) {
          const data = await res.json();
          isCorrect = Boolean(data.correct);
          resolvedAnswer = typeof data.answer === "string" ? data.answer : "";
        }
      } catch {
        isCorrect = false;
      }
    } else {
      isCorrect =
        selectedOpt.toLowerCase().trim() ===
        (item.answer || "").toLowerCase().trim();
    }

    setCorrectAnswer(resolvedAnswer);

    if (isCorrect) {
      setFeedback("correct");
      setScore((s) => s + 10);
      setProgress((p) => Math.min(p + 10, 100));
    } else {
      setFeedback("incorrect");
    }

    nextTimerRef.current = setTimeout(() => {
      setProcessing(false);
      loadQuestion();
    }, 1500);
  };

  if (loading && !item) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl shadow-sm border-2 border-slate-200 min-h-[400px]">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-bold">Yuklanmoqda...</p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl shadow-sm border-2 border-slate-200 min-h-[400px] text-center space-y-4">
        <p className="text-slate-700 font-extrabold text-lg">
          {loadError || "Savollar topilmadi."}
        </p>
        <button
          onClick={() => loadQuestion()}
          className="px-5 py-2.5 rounded-2xl bg-indigo-500 text-white font-bold hover:bg-indigo-600 transition-colors"
        >
          Qayta urinish
        </button>
      </div>
    );
  }

  // Theme based on game type
  const theme = {
    quiz: { bg: "bg-blue-500", text: "text-blue-500", light: "bg-blue-50", hover: "hover:bg-blue-50 hover:border-blue-300" },
    listen: { bg: "bg-purple-500", text: "text-purple-500", light: "bg-purple-50", hover: "hover:bg-purple-50 hover:border-purple-300" },
    match: { bg: "bg-green-500", text: "text-green-500", light: "bg-green-50", hover: "hover:bg-green-50 hover:border-green-300" },
    translate: { bg: "bg-orange-500", text: "text-orange-500", light: "bg-orange-50", hover: "hover:bg-orange-50 hover:border-orange-300" }
  }[gameType];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header Bar */}
      <div className="bg-white rounded-3xl p-4 flex items-center justify-between border-2 border-slate-200 shadow-sm">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-xl ${theme.bg} text-white`}>
            {gameType === 'listen' ? <Headphones className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
          </div>
          <h2 className="font-black text-xl text-slate-800">{title}</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-yellow-100 text-yellow-600 px-3 py-1.5 rounded-xl font-bold">
            <Trophy className="w-4 h-4" /> {score}
          </div>
        </div>
      </div>

      <ProgressBar value={progress} />

      {/* Game Card */}
      <div className="bg-white rounded-3xl p-6 md:p-10 border-2 border-slate-200 shadow-sm min-h-[400px] flex flex-col justify-center">
        
        {/* Question Area */}
        <div className="text-center mb-10">
          {gameType === "listen" ? (
            <div className="flex flex-col items-center gap-4">
              <button
                onClick={() => speak(item?.audioText || item?.answer || "")}
                className="w-20 h-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center hover:bg-purple-200 transition-colors shadow-inner"
              >
                <Headphones className="w-10 h-10" />
              </button>
              <h3 className="text-2xl font-black text-slate-800">
                Eshiting va tanlang
              </h3>
            </div>
          ) : (
            <h3 className="text-3xl font-black text-slate-800 tracking-tight leading-tight">
              {item?.question}
            </h3>
          )}
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {item?.options?.map((opt: string, i: number) => {
            const isSelected = answer === opt;
            const isCorrectAnswer =
              Boolean(correctAnswer) &&
              opt.toLowerCase().trim() === correctAnswer.toLowerCase().trim();

            let btnClass = `p-5 rounded-2xl border-2 text-xl font-bold transition-all text-left group flex items-center gap-3 bg-white `;
            
            if (!feedback) {
              btnClass += `border-slate-200 text-slate-700 ${theme.hover} hover:shadow-sm`;
            } else {
              if (isSelected && feedback === "correct") {
                btnClass += "border-green-500 bg-green-50 text-green-700 scale-[1.02] shadow-md";
              } else if (isSelected && feedback === "incorrect") {
                btnClass += "border-red-500 bg-red-50 text-red-700";
              } else if (!isSelected && isCorrectAnswer && feedback === "incorrect") {
                btnClass += "border-green-500 bg-green-50 text-green-700";
              } else {
                btnClass += "border-slate-200 text-slate-400 opacity-50";
              }
            }

            return (
              <button
                key={i}
                disabled={!!feedback || processing}
                onClick={() => handleSubmit(opt)}
                className={btnClass}
              >
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-sm
                  ${feedback && isSelected && feedback === "correct" ? "border-green-500 bg-green-500 text-white" : ""}
                  ${feedback && isSelected && feedback === "incorrect" ? "border-red-500 bg-red-500 text-white" : ""}
                  ${feedback && !isSelected && isCorrectAnswer ? "border-green-500 bg-green-500 text-white" : ""}
                  ${!feedback ? "border-slate-300 text-slate-400 group-hover:border-slate-400" : ""}
                `}>
                  {feedback && isCorrectAnswer ? <Check className="w-5 h-5"/> : feedback && isSelected && feedback === "incorrect" ? <X className="w-5 h-5"/> : (i + 1)}
                </div>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Feedback Area */}
        {feedback && (
          <div className={`mt-8 p-4 rounded-2xl flex items-center gap-3 font-bold animate-in slide-in-from-bottom-4 duration-300 ${
            feedback === "correct" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}>
            {feedback === "correct" ? (
              <>
                <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                Zo'r! To'g'ri javob.
              </>
            ) : (
              <>
                <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center">
                  <X className="w-5 h-5" />
                </div>
                Xato javob. Keyingisida omad!
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
