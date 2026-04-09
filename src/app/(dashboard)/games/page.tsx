"use client";

import { useState } from "react";
import { Gamepad2, Brain, Type, Keyboard, Puzzle, Sparkles } from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { GameEngine } from "@/components/games/GameEngine";

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<
    "quiz" | "match" | "typing" | "grammar" | null
  >(null);

  const games = [
    {
      type: "quiz",
      title: "English Adventure Quiz 🌟",
      desc: "Colors, animals, and fun questions! Win stars 🌟",
      icon: <Brain size={40} />,
      color: "text-blue-500",
      bg: "bg-blue-100",
    },
    {
      type: "match",
      title: "Word Magic Match ✨",
      desc: "Find the right pairs and opposites! 🎩",
      icon: <Puzzle size={40} />,
      color: "text-green-500",
      bg: "bg-green-100",
    },
    {
      type: "typing",
      title: "Typing Hero 🚀",
      desc: "Type fast and level up your English! ⌨️",
      icon: <Keyboard size={40} />,
      color: "text-yellow-500",
      bg: "bg-yellow-100",
    },
    {
      type: "grammar",
      title: "Grammar Wizard 🧙‍♂️",
      desc: "Fill in the blanks and cast a grammar spell! 📚",
      icon: <Type size={40} />,
      color: "text-red-500",
      bg: "bg-red-100",
    },
  ] as const;

  if (selectedGame) {
    return (
      <GameEngine type={selectedGame} goBack={() => setSelectedGame(null)} />
    );
  }

  return (
    <div className="space-y-10 animate-slide-up pb-24 max-w-5xl mx-auto">
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-[2rem] p-8 md:p-12 text-white shadow-xl overflow-hidden relative border-4 border-white">
        <div className="relative z-10 w-full md:w-2/3">
          <div className="inline-flex items-center bg-yellow-400 text-black px-4 py-1.5 rounded-full font-bold text-sm tracking-wide mb-6 shadow-sm border border-yellow-300">
            <Sparkles className="w-4 h-4 mr-2" />
            Play & Learn 🌟
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black flex items-center gap-4 mb-4 drop-shadow-md leading-tight">
            Game Zone <span className="text-5xl md:text-6xl">🎮</span>
          </h1>
          <p className="text-blue-100 font-bold text-lg md:text-2xl leading-relaxed">
            Play fun games, master English words, and collect massive XP and Stars! 🚀✨
          </p>
        </div>

        {/* Decorative background elements */}
        <div className="absolute -right-10 -bottom-16 w-64 h-64 bg-blue-400 rounded-full blur-3xl opacity-50 z-0"></div>
        <div className="absolute top-4 right-10 text-6xl opacity-20 z-0 transform rotate-12 animate-bounce-short">
          🏆
        </div>
        <div className="absolute bottom-10 right-40 text-5xl opacity-40 z-0 transform -rotate-12">
          ⭐
        </div>
        <div className="absolute top-1/2 right-1/4 text-6xl opacity-20 z-0 transform rotate-45">
          🎈
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {games.map((g) => (
          <div
            key={g.type}
            className="group relative rounded-[2rem] border-b-[8px] border-4 border-slate-200 bg-white shadow-lg flex items-center p-8 cursor-pointer hover:border-b-[4px] hover:translate-y-[4px] active:translate-y-[8px] active:border-b-0 transition-all duration-150 overflow-hidden"
            onClick={() => setSelectedGame(g.type)}
          >
            {/* Background Accent */}
            <div
              className={`absolute -right-16 -top-16 w-40 h-40 rounded-full opacity-20 transition-transform duration-500 group-hover:scale-150 ${g.bg}`}
            ></div>

            <div
              className={`p-6 rounded-3xl ${g.bg} ${g.color} mr-6 shadow-inner z-10 transform group-hover:rotate-12 transition-transform`}
            >
              {g.icon}
            </div>

            <div className="z-10 flex-1">
              <h2 className="text-2xl lg:text-3xl font-black text-slate-800">{g.title}</h2>
              <p className="text-slate-500 mt-2 font-bold text-sm lg:text-base leading-snug">
                {g.desc}
              </p>
            </div>

            <div className="z-10 ml-4 group-hover:translate-x-3 transition-transform">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 shadow-inner group-hover:bg-blue-500 group-hover:text-white transition-colors text-2xl">
                →
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
