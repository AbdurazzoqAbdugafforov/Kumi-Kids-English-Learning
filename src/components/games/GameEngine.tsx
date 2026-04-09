"use client";

import { useState, useEffect } from "react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { Loader2, Coins as CoinIcon, Star as XPIcon, Volume2, Rocket, ArrowRight } from "lucide-react";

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

  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = "en-US";
      msg.rate = 0.85; // A bit slower for kids
      msg.pitch = 1.1; // Slightly higher pitch
      window.speechSynthesis.speak(msg);
    }
  };

  const fetchGame = async () => {
    setLoading(true);
    setFeedback(null);
    setAnswer("");
    try {
      const res = await fetch(`/api/games/fetch?type=${type}`);
      if (res.ok) {
        const data = await res.json();
        setItem(data);
        if (data.question && type !== "typing") {
          // Add a small delay for speech on load
          setTimeout(() => speakText(data.question.replace(/___/g, " blank ")), 500);
        }
      }
    } catch (e) {}
    setLoading(false);
  };

  useEffect(() => {
    fetchGame();
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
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
        if (data.correct) {
          speakText("Great job! You are a star!");
        } else {
          speakText(`Oops! The correct answer is ${data.answer}`);
        }
      }
    } catch (e) {}
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32 flex-col gap-4">
        <Loader2 className="w-16 h-16 animate-spin text-blue-500" />
        <p className="text-2xl font-black text-slate-400 animate-pulse">Loading adventure...</p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl shadow-sm border-4 border-slate-100 max-w-xl mx-auto">
        <div className="text-6xl mb-4">🧸</div>
        <p className="text-2xl font-black text-slate-700">No games available right now!</p>
        <KumiButton onClick={goBack} className="mt-8 text-xl px-8 py-4" variant="secondary">
          Go Back
        </KumiButton>
      </div>
    );
  }

  // Choose colors/design based on game type
  const theme = {
    quiz: { bg: "bg-blue-50", border: "border-blue-400", title: "English Adventure Quiz 🌟", icon: "🦊" },
    match: { bg: "bg-green-50", border: "border-green-400", title: "Word Magic Match ✨", icon: "🦄" },
    typing: { bg: "bg-yellow-50", border: "border-yellow-400", title: "Typing Hero 🚀", icon: "🚀" },
    grammar: { bg: "bg-red-50", border: "border-red-400", title: "Grammar Wizard 🧙‍♂️", icon: "🦉" },
  }[type] || { bg: "bg-blue-50", border: "border-blue-400", title: "Game", icon: "🎮" };

  // Colors for multiple choice buttons so they are playful
  const buttonColors = ["bg-blue-400", "bg-green-400", "bg-pink-400", "bg-orange-400"];

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-slide-up pb-10">
      {/* HEADER */}
      <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-sm border-4 border-slate-100">
        <KumiButton onClick={goBack} variant="outline" size="sm" className="flex items-center gap-2 text-lg border-2">
          ← Back
        </KumiButton>
        <div className={`px-6 py-2 rounded-2xl shadow-inner ${theme.bg} ${theme.border} border-2`}>
          <span className="font-extrabold text-xl md:text-2xl text-slate-800 tracking-wide flex items-center gap-2">
            <span className="text-3xl">{theme.icon}</span> {theme.title}
          </span>
        </div>
      </div>

      {/* GAME BOARD */}
      <KumiCard bordered className="p-6 md:p-10 text-center space-y-8 shadow-xl bg-white relative overflow-hidden border-4">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-100 rounded-bl-full opacity-50 z-0 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-50 rounded-tr-full opacity-50 z-0 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center gap-6 w-full">
          <div className="flex flex-wrap md:flex-nowrap items-center gap-4 bg-slate-50 px-8 py-6 rounded-[2rem] border-4 border-slate-200 w-full justify-center">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 leading-snug">
              {item.question}
            </h2>
            <button 
              onClick={() => speakText(item.question.replace(/___/g, " blank "))}
              className="p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 hover:scale-110 active:scale-95 transition-all shadow-md shrink-0 flex items-center justify-center cursor-pointer"
              title="Read Question 🦆"
            >
              <Volume2 className="w-8 h-8" />
            </button>
          </div>

          {/* MULTIPLE CHOICE UI (Quiz, Match, Grammar) */}
          {["quiz", "match", "grammar"].includes(item.type) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full mt-6">
              {item.options.map((opt, i) => {
                let isCorrect = feedback && opt.toLowerCase() === item.answer.toLowerCase();
                let isSelectedWrong = feedback && opt === answer && !isCorrect;
                
                let btnClass = "text-2xl md:text-3xl py-6 px-4 rounded-[2rem] font-bold transition-all duration-200 shadow-md flex items-center justify-center gap-2 ";
                
                if (feedback) {
                  if (isCorrect) {
                     // Correct answer UI
                    btnClass += "bg-green-500 border-green-700 text-white scale-105 border-4 animate-bounce-short z-10 shadow-lg"; 
                  } else if (isSelectedWrong) {
                     // Wrong clicked UI
                    btnClass += "bg-red-400 border-red-600 text-white opacity-60 border-4"; 
                  } else {
                     // Ignored UI
                    btnClass += "bg-slate-100 border-slate-300 text-slate-400 opacity-50 border-4"; 
                  }
                } else {
                     // Default UI with playful b-8 borders and hover translations
                    btnClass += `${buttonColors[i % 4]} border-black/20 text-white hover:-translate-y-2 hover:shadow-xl active:translate-y-2 active:border-b-4 border-b-8`;
                }

                return (
                  <button
                    key={i}
                    onClick={() => {
                      if (!feedback) {
                        setAnswer(opt);
                        handleSubmit(opt);
                      }
                    }}
                    disabled={!!feedback}
                    className={btnClass}
                  >
                    {isCorrect && "🎉 "}
                    {isSelectedWrong && "❌ "}
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {/* TYPING UI */}
          {item.type === "typing" && (
            <div className="flex flex-col gap-6 w-full max-w-lg mx-auto mt-4">
              <div className="relative">
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-5xl animate-bounce">
                  🚀
                </div>
                <input
                  type="text"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  disabled={!!feedback}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && answer) handleSubmit(answer);
                  }}
                  className="w-full rounded-[2rem] border-8 border-slate-200 p-6 pt-10 focus:border-yellow-400 focus:outline-none text-2xl md:text-3xl text-center font-black text-slate-700 transition-all shadow-inner bg-slate-50"
                  placeholder="Type the magic words..."
                />
              </div>
              <button
                disabled={!!feedback || !answer}
                onClick={() => handleSubmit(answer)}
                className={`py-5 px-8 text-2xl font-black rounded-full shadow-lg border-b-8 text-white transition-all flex items-center justify-center gap-3 mx-auto w-full ${!answer || !!feedback ? "bg-slate-300 border-slate-400 cursor-not-allowed opacity-50" : "bg-yellow-500 border-yellow-600 hover:bg-yellow-400 hover:-translate-y-1 active:translate-y-2 active:border-b-4 cursor-pointer"}`}
              >
                Go! 🚀
              </button>
            </div>
          )}
        </div>
      </KumiCard>

      {/* FEEDBACK SECTION */}
      {feedback && (
        <div
          className={`p-10 rounded-[3rem] border-8 shadow-2xl text-center font-bold animate-slide-up relative overflow-hidden ${
            feedback.correct 
            ? "bg-green-100 border-green-400 text-green-900" 
            : "bg-red-50 border-red-400 text-red-900"
          }`}
        >
          {/* Fun correct/wrong decorations */}
          {feedback.correct && (
            <div className="absolute inset-0 z-0 opacity-40 pointer-events-none flex items-center justify-around px-2">
              <span className="text-7xl animate-pulse delay-100">🌟</span>
              <span className="text-8xl animate-bounce delay-300">🎉</span>
              <span className="text-7xl animate-pulse delay-500">🎈</span>
            </div>
          )}

          <div className="relative z-10 w-full flex flex-col items-center">
            <div className="text-6xl md:text-7xl mb-6 drop-shadow-sm flex items-center justify-center gap-4">
              {feedback.correct ? "🌟 SUPER! 🌟" : "Oops! 😅"}
            </div>
            
            <div className="mb-6 text-2xl lg:text-3xl font-black">
              {feedback.correct ? (
                "You are amazing!"
              ) : (
                <div className="flex flex-col items-center gap-3">
                  Right answer: 
                  <div className="bg-red-200 px-6 py-3 rounded-2xl text-red-800 text-3xl md:text-4xl border-4 border-red-300 shadow-sm flex items-center gap-3 cursor-pointer" onClick={() => speakText(feedback.answer)}>
                    {feedback.answer} <Volume2 className="w-8 h-8 opacity-70" />
                  </div>
                </div>
              )}
            </div>
            
            {feedback.correct && (
              <div className="flex flex-wrap items-center justify-center gap-4 mt-8 mb-8">
                <div className="flex flex-col items-center bg-white px-8 py-4 rounded-[2rem] shadow-md border-4 border-green-500 transform -rotate-3 hover:rotate-0 transition-transform">
                  <span className="flex items-center text-blue-500 font-black text-4xl lg:text-5xl drop-shadow-sm">
                    <XPIcon className="w-10 h-10 lg:w-12 lg:h-12 mr-2 fill-current text-blue-500" /> +{feedback.xp}
                  </span>
                  <span className="text-slate-500 uppercase tracking-widest mt-2 font-bold">XP Points</span>
                </div>
                <div className="flex flex-col items-center bg-white px-8 py-4 rounded-[2rem] shadow-md border-4 border-green-500 transform rotate-3 hover:rotate-0 transition-transform">
                  <span className="flex items-center text-yellow-500 font-black text-4xl lg:text-5xl drop-shadow-sm">
                    <CoinIcon className="w-10 h-10 lg:w-12 lg:h-12 mr-2 text-yellow-400 fill-yellow-400" /> +{feedback.coins}
                  </span>
                  <span className="text-slate-500 uppercase tracking-widest mt-2 font-bold">Coins</span>
                </div>
              </div>
            )}
            
            <button
              onClick={fetchGame}
              className={`mt-4 px-12 md:px-16 py-5 text-2xl md:text-3xl font-black rounded-[2rem] shadow-lg border-b-8 text-white transition-all hover:-translate-y-1 active:translate-y-2 active:border-b-4 flex items-center gap-3 ${feedback.correct ? "bg-blue-500 border-blue-600 hover:bg-blue-400" : "bg-slate-400 border-slate-500 hover:bg-slate-500"}`}
            >
              Next Game <ArrowRight className="w-8 h-8" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
