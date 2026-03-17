"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Trophy, Medal, Flame, Star } from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { useAuth } from "@/components/providers/AuthProvider";
import { cn } from "@/lib/utils";
import { avatarUrl, resolveAvatar } from "@/lib/avatar";

interface Leader {
  _id: string;
  name: string;
  avatar: string;
  xp: number;
  level: number;
  streak: number;
}

const rankStyles = [
  "bg-gradient-to-br from-yellow-400 to-yellow-500 border-yellow-600",
  "bg-gradient-to-br from-gray-300  to-gray-400  border-gray-500",
  "bg-gradient-to-br from-amber-600 to-amber-700 border-amber-800",
];

const rankIcons = ["🥇", "🥈", "🥉"];

export default function LeaderboardPage() {
  const { user } = useAuth();
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadLeaders = async () => {
      try {
        const response = await fetch("/api/users/leaderboard", {
          cache: "no-store",
        });
        if (!response.ok) {
          if (active) {
            setLeaders([]);
          }
          return;
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("application/json")) {
          if (active) {
            setLeaders([]);
          }
          return;
        }

        const json = await response.json();
        if (active) {
          setLeaders(json.data?.leaders ?? []);
        }
      } catch {
        if (active) {
          setLeaders([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadLeaders();

    const intervalId = window.setInterval(loadLeaders, 5000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="text-center">
        <h1 className="text-4xl font-black text-kumi-text flex items-center justify-center gap-3">
          <Trophy className="w-9 h-9 text-kumi-yellow fill-kumi-yellow" />
          Champions Board
        </h1>
        <p className="text-kumi-muted font-semibold mt-1">
          Top 10 students this week 🏆
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-3xl bg-black/5 animate-pulse"
            />
          ))}
        </div>
      ) : leaders.length === 0 ? (
        <p className="text-center text-kumi-muted font-bold py-16 text-lg">
          No students yet — be the first! 🚀
        </p>
      ) : (
        <>
          {/* Podium for top 3 */}
          {leaders.length >= 3 && (
            <div className="flex items-end justify-center gap-4 mb-6">
              {[leaders[1], leaders[0], leaders[2]].map((leader, i) => {
                const realRank = i === 0 ? 1 : i === 1 ? 0 : 2;
                const heights = ["h-28", "h-36", "h-24"];
                const avatarSrc =
                  resolveAvatar(leader.avatar || "") ?? avatarUrl(leader.name);
                return (
                  <div
                    key={leader._id}
                    className="flex flex-col items-center gap-2 animate-bounce-in"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <span className="text-2xl">{rankIcons[realRank]}</span>
                    {avatarSrc ? (
                      <Image
                        src={avatarSrc}
                        alt={leader.name}
                        width={52}
                        height={52}
                        unoptimized
                        className="rounded-full border-4 border-white shadow-kumi"
                      />
                    ) : (
                      <div className="w-13 h-13 rounded-full bg-kumi-yellow flex items-center justify-center font-black text-lg border-4 border-white shadow-kumi">
                        {leader.name[0]}
                      </div>
                    )}
                    <p className="font-extrabold text-sm text-kumi-text max-w-[80px] truncate text-center">
                      {leader.name}
                    </p>
                    <div
                      className={cn(
                        "rounded-t-2xl w-20 flex flex-col items-center justify-end pb-2",
                        heights[i],
                        rankStyles[realRank],
                      )}
                    >
                      <span className="text-white font-black text-sm">
                        {leader.xp.toLocaleString()}
                      </span>
                      <span className="text-white/70 text-xs font-bold">
                        XP
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Full list */}
          <div className="space-y-3">
            {leaders.map((leader, idx) => {
              const rank = idx + 1;
              const isMe =
                leader._id === (user as any)?._id || leader.name === user?.name;
              const avatarSrc =
                resolveAvatar(leader.avatar || "") ?? avatarUrl(leader.name);
              return (
                <KumiCard
                  key={leader._id}
                  padding="sm"
                  className={cn(
                    "flex items-center gap-4",
                    isMe && "ring-2 ring-kumi-yellow bg-kumi-yellow/5",
                    rank <= 3 && "shadow-kumi",
                  )}
                >
                  {/* Rank */}
                  <div
                    className={cn(
                      "flex-shrink-0 w-9 h-9 rounded-2xl flex items-center justify-center font-black text-base",
                      rank === 1
                        ? "bg-yellow-400 text-white"
                        : rank === 2
                          ? "bg-gray-300 text-gray-700"
                          : rank === 3
                            ? "bg-amber-600 text-white"
                            : "bg-black/5 text-kumi-muted",
                    )}
                  >
                    {rank <= 3 ? rankIcons[rank - 1] : rank}
                  </div>

                  {/* Avatar */}
                  {avatarSrc ? (
                    <Image
                      src={avatarSrc}
                      alt={leader.name}
                      width={44}
                      height={44}
                      unoptimized
                      className="rounded-full border-2 border-kumi-yellow/50 flex-shrink-0"
                    />
                  ) : (
                    <div className="flex-shrink-0 w-11 h-11 rounded-full bg-kumi-yellow/30 flex items-center justify-center font-black text-kumi-text">
                      {leader.name[0]}
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p
                      className={cn(
                        "font-extrabold text-kumi-text truncate",
                        isMe && "text-kumi-blue-dark",
                      )}
                    >
                      {leader.name}{" "}
                      {isMe && (
                        <span className="text-xs text-kumi-muted">(You)</span>
                      )}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-bold text-kumi-muted">
                        Lv {leader.level}
                      </span>
                      {leader.streak > 0 && (
                        <span className="flex items-center gap-0.5 text-xs font-bold text-orange-500">
                          <Flame className="w-3 h-3 fill-orange-500" />
                          {leader.streak}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* XP */}
                  <div className="text-right flex-shrink-0">
                    <p className="font-black text-kumi-text text-lg flex items-center gap-1 justify-end">
                      <Star className="w-4 h-4 fill-kumi-yellow text-kumi-yellow" />
                      {leader.xp.toLocaleString()}
                    </p>
                    <p className="text-xs text-kumi-muted font-bold">XP</p>
                  </div>
                </KumiCard>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
