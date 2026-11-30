"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Rocket,
  Sparkles,
  Star,
  Trophy,
  Flame,
} from "lucide-react";
import { useAuth } from "@/frontend/components/providers/AuthProvider";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";
import { XPBar } from "@/frontend/components/ui/XPBar";
import { BigButtonNav } from "@/frontend/components/dashboard/BigButtonNav";
import { StreakFlame } from "@/frontend/components/dashboard/StreakFlame";
import { DailyQuestCard } from "@/frontend/components/dashboard/DailyQuestCard";
import { LevelUpCelebration } from "@/frontend/components/dashboard/LevelUpCelebration";
import { resolveAvatar } from "@/shared/constants/avatar";

interface RecentProgress {
  _id: string;
  testId: {
    _id?: string;
    title: string;
    difficulty: string;
    category?: string;
  };
  score: number;
  xpEarned: number;
  date: string;
}

function levelAvatar(level: number) {
  if (level >= 10) return "🦸‍♂️";
  if (level >= 7) return "🦁";
  if (level >= 4) return "🚀";
  return "🙂";
}

function badgeFromXP(xp: number) {
  const badges = [
    "Vocabulary Master",
    "Grammar Hero",
    "Speaking Star",
    "Reading Rocket",
    "Listening Ninja",
  ];
  const idx = Math.max(0, Math.floor(xp / 100) - 1) % badges.length;
  return badges[idx];
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "☀️ Good morning";
  if (h < 17) return "🌤 Good afternoon";
  return "🌙 Good evening";
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, refresh } = useAuth();

  const [recent, setRecent] = useState<RecentProgress[]>([]);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [oldLevel, setOldLevel] = useState(1);

  useEffect(() => {
    const loadRecent = async () => {
      try {
        const response = await fetch("/api/progress?limit=20");
        if (!response.ok) {
          setRecent([]);
          return;
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("application/json")) {
          setRecent([]);
          return;
        }

        const json = await response.json();
        setRecent(json.data?.records ?? []);
      } catch {
        setRecent([]);
      }
    };

    void loadRecent();
  }, []);

  useEffect(() => {
    if (!user || typeof window === "undefined") return;
    const key = `kumi-last-level-${user.id}`;
    const prev = Number(localStorage.getItem(key) ?? String(user.level));
    if (user.level > prev) {
      setOldLevel(prev);
      setShowLevelUp(true);
    }
    localStorage.setItem(key, String(user.level));
  }, [user]);

  const grantBonusXp = async (reason: "daily_quest" | "streak_restart") => {
    try {
      await fetch("/api/progress/bonus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
      });
      await refresh();
    } catch {
      // ignore soft-fail in UI bonus flow
    }
  };

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-kumi-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const avatarSrc = resolveAvatar(user.avatar ?? "");
  const recentPreview = recent.slice(0, 6);
  const topRecent = recent.length
    ? [...recent].sort((a, b) => b.score - a.score)[0]
    : null;
  const recentAverageScore = recentPreview.length
    ? Math.round(
        recentPreview.reduce((sum, item) => sum + item.score, 0) /
          recentPreview.length,
      )
    : 0;
  const completedTests = user.completed_tests?.length ?? 0;

  return (
    <div className="relative space-y-8 animate-slide-up pb-24 max-w-5xl mx-auto w-full">
      <div className="pointer-events-none absolute -top-8 -right-10 w-40 h-40 rounded-full bg-kumi-blue/15 blur-3xl" />
      <div className="pointer-events-none absolute top-56 -left-8 w-36 h-36 rounded-full bg-kumi-yellow/20 blur-3xl" />

      <LevelUpCelebration
        open={showLevelUp}
        level={user.level}
        oldAvatar={levelAvatar(oldLevel)}
        newAvatar={levelAvatar(user.level)}
        badgeName={badgeFromXP(user.xp)}
        onClose={() => setShowLevelUp(false)}
        onViewBadges={() => {
          setShowLevelUp(false);
          router.push("/profile");
        }}
      />

      {/* Main Banner */}
      <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-8 shadow-[0_8px_0_#E5E5E5] relative overflow-hidden flex flex-col md:flex-row items-center md:items-start justify-between gap-6 transform transition-all hover:-translate-y-1">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#1CB0F6]/10 rounded-bl-full pointer-events-none" />
        <div className="absolute bottom-0 right-20 w-32 h-32 bg-[#FFC800]/10 rounded-tl-full pointer-events-none" />

        <div className="z-10">
          <p className="text-[#AFAF00] font-extrabold text-lg uppercase tracking-wider">
            {getGreeting()},
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-[#4B4B4B] leading-tight mb-4 flex items-center gap-2">
            {user.name}! 👋
          </h1>

          <div className="mt-2 flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-[#1CB0F6] text-white px-3 py-1.5 rounded-xl font-bold shadow-[0_4px_0_#1899D6]">
              <Rocket className="w-4 h-4" /> Level {user.level}
            </div>
            <div className="flex items-center gap-2 bg-[#FFC800] text-white px-3 py-1.5 rounded-xl font-bold shadow-[0_4px_0_#E5B400]">
              <Trophy className="w-4 h-4" /> {user.xp.toLocaleString()} XP
            </div>
            <div className="flex items-center gap-2 bg-[#58CC02] text-white px-3 py-1.5 rounded-xl font-bold shadow-[0_4px_0_#4CA801]">
              <Flame className="w-4 h-4" /> {user.streak} day streak
            </div>
            {topRecent && (
              <div className="flex items-center gap-2 bg-[#CE82FF] text-white px-3 py-1.5 rounded-xl font-bold shadow-[0_4px_0_#A568CC]">
                <Star className="w-4 h-4" /> Best score {topRecent.score}%
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={() => router.push("/tests")}
              className="bg-[#58CC02] hover:bg-[#4CA801] text-white font-black text-lg py-3 px-6 rounded-2xl shadow-[0_4px_0_#4CA801] active:shadow-none active:translate-y-1 transition-all uppercase tracking-wide flex items-center gap-2"
            >
              Start Quiz <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => router.push("/tests")}
              className="bg-white hover:bg-[#F7F7F7] text-[#1CB0F6] border-2 border-[#E5E5E5] font-black text-lg py-3 px-6 rounded-2xl shadow-[0_4px_0_#E5E5E5] active:shadow-none active:translate-y-1 transition-all uppercase tracking-wide"
            >
              Take Quiz
            </button>
          </div>
        </div>

        <div className="flex-shrink-0 z-10">
          {avatarSrc ? (
            <Image
              src={avatarSrc}
              alt={user.name}
              width={100}
              height={100}
              className="rounded-full border-4 border-[#1CB0F6] bg-white shadow-[0_4px_0_#1899D6] transform hover:scale-110 transition-transform duration-300"
              unoptimized
            />
          ) : (
            <div className="w-[100px] h-[100px] rounded-full bg-[#1CB0F6] flex items-center justify-center text-4xl font-black text-white border-4 border-[#1899D6] shadow-[0_4px_0_#1899D6] transform hover:scale-110 transition-transform duration-300">
              {user.name[0]}
            </div>
          )}
        </div>
      </div>

      <DailyQuestCard
        userId={user.id}
        recent={recent}
        onGrantBonus={grantBonusXp}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-sm lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="text-2xl font-black text-[#4B4B4B] flex items-center gap-2">
              <Star className="w-6 h-6 text-[#1CB0F6]" />
              Progress Snapshot
            </h2>
            <div className="bg-[#58CC02]/10 text-[#58CC02] border-2 border-[#58CC02]/20 px-3 py-1 rounded-xl text-sm font-black uppercase flex items-center gap-1">
              <Sparkles className="w-4 h-4" /> Live stats
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl border-2 border-[#1CB0F6]/20 bg-[#1CB0F6]/10 px-4 py-4 shadow-sm flex flex-col items-center justify-center transform hover:scale-105 transition-transform cursor-default">
              <p className="text-xs font-black uppercase tracking-wider text-[#1CB0F6]">
                Level
              </p>
              <p className="text-3xl font-black text-[#1CB0F6] mt-1">
                {user.level}
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#FFC800]/20 bg-[#FFC800]/10 px-4 py-4 shadow-sm flex flex-col items-center justify-center transform hover:scale-105 transition-transform cursor-default">
              <p className="text-xs font-black uppercase tracking-wider text-[#FFC800]">
                XP
              </p>
              <p className="text-3xl font-black text-[#FFC800] mt-1">
                {user.xp}
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#58CC02]/20 bg-[#58CC02]/10 px-4 py-4 shadow-sm flex flex-col items-center justify-center transform hover:scale-105 transition-transform cursor-default">
              <p className="text-xs font-black uppercase tracking-wider text-[#58CC02]">
                Streak
              </p>
              <p className="text-3xl font-black text-[#58CC02] mt-1">
                {user.streak}d
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#CE82FF]/20 bg-[#CE82FF]/10 px-4 py-4 shadow-sm flex flex-col items-center justify-center transform hover:scale-105 transition-transform cursor-default">
              <p className="text-xs font-black uppercase tracking-wider text-[#CE82FF]">
                Avg Score
              </p>
              <p className="text-3xl font-black text-[#CE82FF] mt-1">
                {recentAverageScore}%
              </p>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#E5E5E5] bg-[#F7F7F7] p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="text-sm font-black text-[#4B4B4B] uppercase tracking-wide flex items-center gap-2">
                <Star className="w-5 h-5 text-[#FFC800] fill-[#FFC800]" />
                XP Progress
              </p>
              <p className="text-xs font-extrabold text-[#AFAF00] uppercase">
                Completed tests: {completedTests}
              </p>
            </div>
            <XPBar xp={user.xp} level={user.level} />
          </div>
        </div>

        <StreakFlame
          streak={user.streak}
          userId={user.id}
          onGrantBonus={grantBonusXp}
        />
      </div>

      <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-2xl font-black text-[#4B4B4B] flex items-center gap-2">
            <Rocket className="w-6 h-6 text-[#FFC800]" /> Choose your next
            adventure! ✨
          </h2>
          <div className="bg-[#1CB0F6]/10 text-[#1CB0F6] border-2 border-[#1CB0F6]/20 px-3 py-1 rounded-xl text-sm font-black uppercase flex items-center gap-1">
            <Sparkles className="w-4 h-4" /> Quick Actions
          </div>
        </div>
        <BigButtonNav />
      </div>

      <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-6 flex-wrap">
          <h2 className="text-2xl font-black text-[#4B4B4B] flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#CE82FF]" />
            Recent Results
          </h2>
          <div className="bg-[#CE82FF]/10 text-[#CE82FF] border-2 border-[#CE82FF]/20 px-3 py-1 rounded-xl text-sm font-black uppercase">
            {recent.length} records
          </div>
        </div>

        {recentPreview.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentPreview.map((r) => (
              <div
                key={r._id}
                className={`rounded-2xl border-2 border-[#E5E5E5] p-5 shadow-sm transform transition-all hover:-translate-y-1 ${
                  r.score >= 80
                    ? "hover:border-[#58CC02] hover:shadow-[0_6px_0_#58CC02]"
                    : r.score >= 60
                      ? "hover:border-[#FFC800] hover:shadow-[0_6px_0_#E5B400]"
                      : "hover:border-[#FF4B4B] hover:shadow-[0_6px_0_#E23B3B]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-extrabold text-[#4B4B4B] text-lg">
                      {r.testId?.title ?? "Test"}
                    </p>
                    <p className="text-sm font-bold text-[#AFAF00] uppercase tracking-wide">
                      {r.testId?.difficulty}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-3xl font-black ${
                        r.score >= 80
                          ? "text-[#58CC02]"
                          : r.score >= 60
                            ? "text-[#FFC800]"
                            : "text-[#FF4B4B]"
                      }`}
                    >
                      {r.score}%
                    </p>
                    <p className="text-sm font-black text-[#CE82FF] bg-[#CE82FF]/10 px-2 py-0.5 rounded-lg inline-block mt-1">
                      +{r.xpEarned} XP
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center space-y-3">
            <p className="text-xl font-black text-[#4B4B4B]">
              Hali natija yo'q — birinchi testni boshlaymiz!
            </p>
            <p className="text-sm font-bold text-[#AFAF00] uppercase">
              Dars yoki testni boshlang, natijalar shu yerda ko'rinadi.
            </p>
            <div className="flex justify-center pt-2">
              <button
                onClick={() => router.push("/tests")}
                className="bg-[#1CB0F6] hover:bg-[#1899D6] text-white font-black text-lg py-3 px-6 rounded-2xl shadow-[0_4px_0_#1899D6] active:shadow-none active:translate-y-1 transition-all uppercase tracking-wide flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" /> Testni boshlash
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
