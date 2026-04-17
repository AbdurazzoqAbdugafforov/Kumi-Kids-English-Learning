"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Sparkles, Star } from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";

interface RecentProgressItem {
  date: string;
  score: number;
}

interface DailyQuestCardProps {
  userId: string;
  recent: RecentProgressItem[];
  onGrantBonus: (reason: "daily_quest") => Promise<void>;
}

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function DailyQuestCard({
  userId,
  recent,
  onGrantBonus,
}: DailyQuestCardProps) {
  const [claimed, setClaimed] = useState(false);
  const [claiming, setClaiming] = useState(false);

  const today = todayKey();
  const questType = useMemo(
    () => (new Date().getDate() % 2 === 0 ? "lessons" : "tests"),
    [],
  );

  const lessonStartedTodayCount = useMemo(() => {
    if (typeof window === "undefined") return 0;
    try {
      const raw = localStorage.getItem(
        `kumi-lessons-started-${userId}-${today}`,
      );
      if (!raw) return 0;
      const arr = JSON.parse(raw) as string[];
      return arr.length;
    } catch {
      return 0;
    }
  }, [today, userId]);

  const tests60TodayCount = useMemo(() => {
    return recent.filter(
      (item) => item.date.slice(0, 10) === today && item.score >= 60,
    ).length;
  }, [recent, today]);

  const target = questType === "lessons" ? 3 : 5;
  const progress =
    questType === "lessons" ? lessonStartedTodayCount : tests60TodayCount;
  const done = progress >= target;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const key = `kumi-daily-quest-claimed-${userId}-${today}`;
    setClaimed(localStorage.getItem(key) === "true");
  }, [today, userId]);

  useEffect(() => {
    if (!done || claimed || claiming) return;
    const run = async () => {
      setClaiming(true);
      try {
        await onGrantBonus("daily_quest");
        if (typeof window !== "undefined") {
          localStorage.setItem(
            `kumi-daily-quest-claimed-${userId}-${today}`,
            "true",
          );
        }
        setClaimed(true);
      } finally {
        setClaiming(false);
      }
    };
    void run();
  }, [done, claimed, claiming, onGrantBonus, today, userId]);

  const title =
    questType === "lessons"
      ? "Complete 3 lessons and earn 100 XP!"
      : "Score 60%+ in 5 tests!";

  return (
    <KumiCard variant="green" bordered className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-lg font-black text-kumi-text inline-flex items-center gap-2">
          Today’s Quest!
          <Star className="w-5 h-5 text-kumi-yellow fill-kumi-yellow animate-pulse" />
        </p>
        <span className="text-xs font-bold text-kumi-muted">
          Your goal for today
        </span>
      </div>

      <p className="text-sm font-semibold text-kumi-muted">{title}</p>

      <div className="space-y-1">
        <div className="rounded-full h-3 bg-black/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-kumi-green to-kumi-blue transition-all duration-500"
            style={{
              width: `${Math.min(100, Math.round((progress / target) * 100))}%`,
            }}
          />
        </div>
        <p className="text-xs font-extrabold text-kumi-muted">
          {Math.min(progress, target)}/{target} completed
        </p>
      </div>

      {claimed ? (
        <div className="rounded-2xl border border-kumi-yellow/40 bg-kumi-yellow/25 px-3 py-3 text-center animate-bounce-in">
          <p className="text-lg font-black text-kumi-text inline-flex items-center gap-1 justify-center">
            🎉 Great job! +50 bonus XP
            <Sparkles className="w-4 h-4 text-kumi-yellow-dark" />
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <p className="text-xs font-bold text-kumi-muted">
            The bonus XP is awarded automatically after you finish the quest.
          </p>
          <Link href={questType === "lessons" ? "/lessons" : "/tests"}>
            <KumiButton size="sm" variant="primary">
              Start
            </KumiButton>
          </Link>
        </div>
      )}
    </KumiCard>
  );
}
