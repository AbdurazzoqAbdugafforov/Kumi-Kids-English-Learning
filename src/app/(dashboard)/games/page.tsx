"use client";

import { useState } from "react";
import { Gamepad2, Brain, Type, Keyboard, Puzzle } from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { GameEngine } from "@/components/games/GameEngine";

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<
    "quiz" | "match" | "typing" | "grammar" | null
  >(null);

  const games = [
    {
      type: "quiz",
      title: "Quiz Master",
      icon: <Brain size={32} />,
      color: "text-blue-500",
      bg: "bg-blue-100",
    },
    {
      type: "match",
      title: "Word Match",
      icon: <Puzzle size={32} />,
      color: "text-green-500",
      bg: "bg-green-100",
    },
    {
      type: "typing",
      title: "Speed Typing",
      icon: <Keyboard size={32} />,
      color: "text-yellow-500",
      bg: "bg-yellow-100",
    },
    {
      type: "grammar",
      title: "Grammar Pro",
      icon: <Type size={32} />,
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
      <div className="bg-gradient-to-r from-blue-500 rounded-3xl p-8 text-white shadow-lg overflow-hidden relative">
        <div className="relative z-10 w-full md:w-2/3">
          <h1 className="text-4xl md:text-5xl font-black flex items-center gap-4 mb-4 drop-shadow-md">
            <Gamepad2 className="w-12 h-12 text-blue-200" />
            Game Zone 🎮
          </h1>
          <p className="text-blue-100 font-semibold text-lg md:text-xl leading-relaxed">
            Ready to test your skills? Complete fun games, level up your
            English, and earn massive XP and Coins! 🚀
          </p>
        </div>

        {/* Decorative background elements */}
        <div className="absolute -right-10 -bottom-16 w-64 h-64 bg-blue-400 rounded-full blur-3xl opacity-50 z-0"></div>
        <div className="absolute top-4 right-10 text-6xl opacity-20 z-0 transform rotate-12">
          🏆
        </div>
        <div className="absolute bottom-8 right-40 text-5xl opacity-20 z-0 transform -rotate-12">
          ⭐
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {games.map((g) => (
          <div
            key={g.type}
            className="group relative rounded-3xl border-b-[6px] border-2 border-slate-200 bg-white shadow-md flex items-center p-8 cursor-pointer hover:border-b-[4px] hover:translate-y-[2px] active:translate-y-[6px] active:border-b-0 transition-all duration-150 overflow-hidden"
            onClick={() => setSelectedGame(g.type)}
          >
            {/* Background Accent */}
            <div
              className={`absolute -right-8 -top-8 w-32 h-32 rounded-full opacity-20 transition-transform group-hover:scale-150 ${g.bg}`}
            ></div>

            <div
              className={`p-5 rounded-2xl ${g.bg} ${g.color} mr-6 shadow-sm z-10`}
            >
              {g.icon}
            </div>

            <div className="z-10 flex-1">
              <h2 className="text-2xl font-black text-slate-800">{g.title}</h2>
              <p className="text-slate-500 mt-1 font-semibold text-sm">
                Test your {g.type} skills and earn rewards
              </p>
            </div>

            <div className="z-10 ml-4 group-hover:translate-x-2 transition-transform">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">
                →
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
