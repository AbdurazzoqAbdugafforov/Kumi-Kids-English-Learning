"use client";

import { useState } from "react";
import { KumiCard } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { GameEngine } from "@/frontend/components/games/GameEngine";
import { 
  Puzzle, 
  MessageCircle, 
  Headphones, 
  Zap,
  ArrowLeft 
} from "lucide-react";

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<"match" | "translate" | "listen" | "quiz" | null>(null);

  const games = [
    {
      id: "match",
      title: "Match Madness",
      description: "So'zlarni moslang va tezlikni oshiring!",
      icon: <Puzzle className="w-8 h-8" />,
      theme: { bg: "bg-green-500", text: "text-green-500", light: "bg-green-50" }
    },
    {
      id: "translate",
      title: "Sentence Builder",
      description: "Tarjima qiling va gaplar tuzing.",
      icon: <MessageCircle className="w-8 h-8" />,
      theme: { bg: "bg-orange-500", text: "text-orange-500", light: "bg-orange-50" }
    },
    {
      id: "listen",
      title: "Listen & Spell",
      description: "Eshiting va to'g'ri so'zni toping.",
      icon: <Headphones className="w-8 h-8" />,
      theme: { bg: "bg-purple-500", text: "text-purple-500", light: "bg-purple-50" }
    },
    {
      id: "quiz",
      title: "Speed Quiz",
      description: "Tezkor savollarga to'g'ri javob bering!",
      icon: <Zap className="w-8 h-8" />,
      theme: { bg: "bg-blue-500", text: "text-blue-500", light: "bg-blue-50" }
    }
  ];

  if (selectedGame) {
    const gameInfo = games.find(g => g.id === selectedGame);
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <KumiButton variant="outline" size="sm" onClick={() => setSelectedGame(null)}>
            <ArrowLeft className="w-5 h-5 mr-1" /> Orqaga
          </KumiButton>
        </div>
        <GameEngine 
          gameType={selectedGame} 
          title={gameInfo?.title || "Game"} 
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-slate-800 tracking-tight">
           O'yinlar <span className="text-indigo-500">Zonasi</span>
        </h1>
        <p className="text-lg text-slate-500 font-bold max-w-xl mx-auto">
          Qiziqarli mini-o'yinlar orqali til o'rganish tezligingizni oshiring!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {games.map((g) => (
          <div key={g.id} onClick={() => setSelectedGame(g.id as any)} className="cursor-pointer group relative">
            <div className={`absolute inset-0 bg-slate-200 rounded-3xl translate-y-2 group-hover:translate-y-1 transition-transform`} />
            <div className="relative bg-white rounded-3xl p-6 border-2 border-slate-200 group-hover:-translate-y-1 transition-transform duration-200 ease-in-out flex flex-col h-full">
              <div className="flex items-start gap-4 mb-4">
                <div className={`p-4 rounded-2xl ${g.theme.bg} text-white shadow-inner`}>
                  {g.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-800">{g.title}</h3>
                  <p className="text-slate-500 font-bold">{g.description}</p>
                </div>
              </div>
              <div className="mt-auto pt-4 flex gap-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-xl text-sm font-black ${g.theme.light} ${g.theme.text}`}>
                  O'ynash
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-xl text-sm font-black bg-yellow-100 text-yellow-700">
                  +10 XP
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
