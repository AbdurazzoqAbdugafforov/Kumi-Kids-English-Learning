"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Star,
  BookOpen,
  CheckCircle2,
  BarChart3,
  Target,
  Sparkles,
  Shield,
  Plus,
  Rocket,
  Trophy,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { KumiCard, KumiCardTitle } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { XPBar } from "@/components/ui/XPBar";
import { BigButtonNav } from "@/components/dashboard/BigButtonNav";
import { StreakFlame } from "@/components/dashboard/StreakFlame";
import { DailyQuestCard } from "@/components/dashboard/DailyQuestCard";
import { LevelUpCelebration } from "@/components/dashboard/LevelUpCelebration";
import { resolveAvatar } from "@/lib/avatar";
import { useDisplayMode } from "@/components/providers/DisplayModeProvider";
import { LESSONS, findLessonById } from "@/lib/lessons";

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

interface AnalyticsSummary {
  totalSessions: number;
  averageScore: number;
  categoryBreakdown: Array<{
    category: string;
    avgScore: number;
    sessions: number;
  }>;
  weeklyTrend: Array<{ date: string; avgScore: number }>;
}

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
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

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, refresh } = useAuth();
  const { isParentsMode } = useDisplayMode();
  const [recent, setRecent] = useState<RecentProgress[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [oldLevel, setOldLevel] = useState(1);
  const [showExtraExercises, setShowExtraExercises] = useState(false);
  const todayWords = useMemo(() => {
    if (typeof window === "undefined" || !user?.id) {
      return [] as Array<{ english: string; uzbek: string }>;
    }
    const key = `kumi-lessons-started-${user.id}-${todayKey()}`;
    try {
      const raw = localStorage.getItem(key);
      const ids = raw ? (JSON.parse(raw) as string[]) : [];
      const words = ids
        .map((id) => findLessonById(id))
        .filter((lesson): lesson is NonNullable<typeof lesson> =>
          Boolean(lesson),
        )
        .flatMap((lesson) => lesson.words.slice(0, 2));
      return words.slice(0, 6);
    } catch {
      return [];
    }
  }, [user?.id]);

  useEffect(() => {
    const loadRecent = async () => {
      try {
        const response = await fetch("/api/progress?limit=40");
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

    loadRecent();
  }, []);

  useEffect(() => {
    if (!isParentsMode) return;

    const loadAnalytics = async () => {
      try {
        const response = await fetch("/api/analytics");
        if (!response.ok) {
          setAnalytics({
            totalSessions: 0,
            averageScore: 0,
            categoryBreakdown: [],
            weeklyTrend: [],
          });
          return;
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("application/json")) {
          setAnalytics({
            totalSessions: 0,
            averageScore: 0,
            categoryBreakdown: [],
            weeklyTrend: [],
          });
          return;
        }

        const json = await response.json();
        const trend = (json.data?.scoreTrend ?? []) as Array<{
          date: string;
          avgScore: number;
        }>;
        const categoryBreakdown = (json.data?.categoryBreakdown ??
          []) as Array<{
          category: string;
          avgScore: number;
          sessions: number;
        }>;
        const totalSessions = Number(json.data?.totalSessions ?? 0);
        const averageScore = trend.length
          ? Math.round(
              trend.reduce((sum, day) => sum + day.avgScore, 0) / trend.length,
            )
          : 0;

        const weeklyTrend = [...trend]
          .sort((a, b) => a.date.localeCompare(b.date))
          .slice(-7);

        setAnalytics({
          totalSessions,
          averageScore,
          categoryBreakdown,
          weeklyTrend,
        });
      } catch {
        setAnalytics({
          totalSessions: 0,
          averageScore: 0,
          categoryBreakdown: [],
          weeklyTrend: [],
        });
      }
    };

    loadAnalytics();
  }, [isParentsMode]);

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

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "☀️ Good morning";
    if (h < 17) return "🌤 Good afternoon";
    return "🌙 Good evening";
  };

  const avatarSrc = resolveAvatar(user.avatar ?? "");
  const weakTopic =
    analytics?.categoryBreakdown && analytics.categoryBreakdown.length
      ? [...analytics.categoryBreakdown].sort(
          (a, b) => a.avgScore - b.avgScore,
        )[0]
      : null;
  const focusTopic = weakTopic && weakTopic.avgScore < 85 ? weakTopic : null;

  const sevenDays = analytics?.weeklyTrend ?? [];
  const bestDay = sevenDays.length
    ? [...sevenDays].sort((a, b) => b.avgScore - a.avgScore)[0]
    : null;
  const worstDay = sevenDays.length
    ? [...sevenDays].sort((a, b) => a.avgScore - b.avgScore)[0]
    : null;
  const lowDayRecord =
    worstDay && worstDay.avgScore < 70
      ? recent.find(
          (r) =>
            r.date.slice(0, 10) === worstDay.date && (r.testId as any)?._id,
        )
      : null;

  const extraLessons = LESSONS.filter((lesson) => {
    if (!focusTopic) return lesson.day <= 3;
    return lesson.category.toLowerCase() === focusTopic.category.toLowerCase();
  }).slice(0, 4);
  const recentPreview = recent.slice(0, 8);
  const topRecent = recent.length
    ? [...recent].sort((a, b) => b.score - a.score)[0]
    : null;
  const recentAverageScore = recentPreview.length
    ? Math.round(
        recentPreview.reduce((sum, item) => sum + item.score, 0) /
          recentPreview.length,
      )
    : 0;

  return (
    <div className="relative space-y-8 animate-slide-up">
      <div className="pointer-events-none absolute -top-10 -right-12 w-44 h-44 rounded-full bg-kumi-blue/20 blur-3xl" />
      <div className="pointer-events-none absolute top-52 -left-10 w-40 h-40 rounded-full bg-kumi-yellow/25 blur-3xl" />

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

      {/* Hero greeting */}
      <KumiCard
        bordered
        className="relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-gradient-to-r from-kumi-blue/10 via-kumi-yellow/10 to-kumi-green/10 shadow-[0_20px_45px_rgba(59,130,246,0.14)] backdrop-blur-sm"
      >
        <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-kumi-yellow/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 w-48 h-48 rounded-full bg-kumi-blue/20 blur-2xl" />
        <div>
          <p className="text-kumi-muted font-bold text-lg">
            {isParentsMode ? "👨‍👩‍👧 Parent Dashboard" : `${getGreeting()},`}
          </p>
          <h1 className="text-4xl font-black text-kumi-text leading-tight">
            {isParentsMode
              ? `${user.name}'s Learning Progress`
              : `${user.name}! 👋`}
          </h1>
          <div className="mt-2 flex flex-wrap gap-2">
            {isParentsMode && (
              <KumiBadge size="sm" variant="purple" label="Parent View" />
            )}
            <KumiBadge
              size="sm"
              variant="blue"
              label={`Level ${user.level}`}
              icon={<Rocket className="w-3.5 h-3.5" />}
            />
            <KumiBadge
              size="sm"
              variant="yellow"
              label={`${user.xp.toLocaleString()} XP`}
              icon={<Trophy className="w-3.5 h-3.5" />}
            />
            <KumiBadge
              size="sm"
              variant="green"
              label={`${user.streak} day streak`}
            />
            {topRecent && (
              <KumiBadge
                size="sm"
                variant="yellow"
                label={`Best recent: ${topRecent.score}%`}
              />
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <KumiButton
              size="sm"
              variant="secondary"
              iconRight={<ArrowRight className="w-4 h-4" />}
              onClick={() => router.push("/lessons")}
            >
              {isParentsMode ? "Open Lessons" : "Start Lesson"}
            </KumiButton>
            <KumiButton
              size="sm"
              variant="outline"
              onClick={() =>
                router.push(isParentsMode ? "/analytics" : "/tests")
              }
            >
              {isParentsMode ? "View Analytics" : "Take Quiz"}
            </KumiButton>
          </div>
        </div>
        <div className="flex-shrink-0">
          {avatarSrc ? (
            <Image
              src={avatarSrc}
              alt={user.name}
              width={72}
              height={72}
              className="rounded-full border-4 border-kumi-yellow shadow-kumi ring-2 ring-white/70"
              unoptimized
            />
          ) : (
            <div className="w-18 h-18 rounded-full bg-kumi-yellow flex items-center justify-center text-3xl font-black border-4 border-kumi-yellow-dark shadow-kumi">
              {user.name[0]}
            </div>
          )}
        </div>
      </KumiCard>

      <DailyQuestCard
        userId={user.id}
        recent={recent}
        onGrantBonus={grantBonusXp}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-kumi-blue/35 bg-white/90 px-4 py-3">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-kumi-blue-dark">
            Current Level
          </p>
          <p className="text-2xl font-black text-kumi-text mt-1">
            {user.level}
          </p>
        </div>
        <div className="rounded-2xl border border-kumi-green/35 bg-white/90 px-4 py-3">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-kumi-green-dark">
            Streak
          </p>
          <p className="text-2xl font-black text-kumi-text mt-1">
            {user.streak}d
          </p>
        </div>
        <div className="rounded-2xl border border-kumi-yellow/40 bg-white/90 px-4 py-3">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-kumi-yellow-dark">
            Completed Tests
          </p>
          <p className="text-2xl font-black text-kumi-text mt-1">
            {user.completed_tests?.length ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-kumi-purple/35 bg-white/90 px-4 py-3">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-kumi-muted">
            Recent Avg Score
          </p>
          <p className="text-2xl font-black text-kumi-text mt-1">
            {recentAverageScore}%
          </p>
        </div>
      </div>

      <KumiCard bordered className="space-y-3 bg-white/95">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <KumiCardTitle className="text-xl">
            {isParentsMode ? "Today's Study Plan" : "Bugungi reja"}
          </KumiCardTitle>
          <KumiBadge
            size="sm"
            variant={isParentsMode ? "blue" : "green"}
            label={isParentsMode ? "Structured" : "Easy steps"}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-2xl border border-kumi-blue/30 bg-kumi-blue/10 px-3 py-2.5">
            <p className="text-xs font-extrabold text-kumi-blue-dark uppercase tracking-wide">
              1. Lesson
            </p>
            <p className="text-sm font-bold text-kumi-text mt-1">
              {isParentsMode
                ? "Review current topic"
                : "Yangi so'zlarni o'rgan"}
            </p>
          </div>
          <div className="rounded-2xl border border-kumi-yellow/35 bg-kumi-yellow/20 px-3 py-2.5">
            <p className="text-xs font-extrabold text-kumi-yellow-dark uppercase tracking-wide">
              2. Practice
            </p>
            <p className="text-sm font-bold text-kumi-text mt-1">
              {isParentsMode
                ? "Check test score trend"
                : "Mini test bilan mustahkamla"}
            </p>
          </div>
          <div className="rounded-2xl border border-kumi-green/35 bg-kumi-green/15 px-3 py-2.5">
            <p className="text-xs font-extrabold text-kumi-green-dark uppercase tracking-wide">
              3. Reward
            </p>
            <p className="text-sm font-bold text-kumi-text mt-1">
              {isParentsMode
                ? "Track XP and consistency"
                : "XP ol va streakni saqla"}
            </p>
          </div>
        </div>
      </KumiCard>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* XP Card */}
        <KumiCard
          variant="blue"
          bordered
          className="flex flex-col gap-2 shadow-[0_14px_30px_rgba(59,130,246,0.18)] backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-5 h-5 text-kumi-yellow fill-kumi-yellow" />
            <KumiCardTitle className="!text-white">Your XP</KumiCardTitle>
          </div>
          <p className="text-3xl font-black text-white">
            {user.xp.toLocaleString()}
          </p>
          <XPBar xp={user.xp} level={user.level} />
        </KumiCard>

        {/* Streak Card */}
        <StreakFlame
          streak={user.streak}
          userId={user.id}
          onGrantBonus={grantBonusXp}
        />

        {/* Tests Completed */}
        <KumiCard
          variant="green"
          bordered
          className="flex flex-col justify-center items-center text-center gap-1 shadow-[0_14px_30px_rgba(34,197,94,0.18)] backdrop-blur-sm"
        >
          <CheckCircle2 className="w-8 h-8 text-kumi-green-dark" />
          <p className="text-3xl font-black text-kumi-text">
            {user.completed_tests?.length ?? 0}
          </p>
          <p className="font-bold text-kumi-muted text-sm">Tests Completed</p>
        </KumiCard>
      </div>

      {isParentsMode && (
        <KumiCard
          bordered
          className="space-y-4 bg-gradient-to-r from-kumi-blue/5 to-kumi-green/5"
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-kumi-blue-dark" />
              <h2 className="text-xl font-black text-kumi-text">
                Child Statistics
              </h2>
            </div>
            <KumiBadge size="sm" variant="blue" label="Parent View" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-kumi-blue/10 border border-kumi-blue/30 p-4 shadow-sm">
              <p className="text-xs font-extrabold text-kumi-blue-dark uppercase tracking-wide">
                30-Day Sessions
              </p>
              <p className="text-2xl font-black text-kumi-text mt-1">
                {analytics?.totalSessions ?? 0}
              </p>
            </div>

            <div className="rounded-2xl bg-kumi-green/10 border border-kumi-green/30 p-4 shadow-sm">
              <p className="text-xs font-extrabold text-kumi-green-dark uppercase tracking-wide">
                Average Score
              </p>
              <p className="text-2xl font-black text-kumi-text mt-1 flex items-center gap-1">
                <Target className="w-5 h-5 text-kumi-green-dark" />
                {analytics?.averageScore ?? 0}%
              </p>
            </div>

            <div className="rounded-2xl bg-kumi-yellow/20 border border-kumi-yellow/40 p-4 shadow-sm">
              <p className="text-xs font-extrabold text-kumi-yellow-dark uppercase tracking-wide">
                Completed Tests
              </p>
              <p className="text-2xl font-black text-kumi-text mt-1">
                {user.completed_tests?.length ?? 0}
              </p>
            </div>

            <div className="rounded-2xl bg-kumi-coral/10 border border-kumi-coral/30 p-4 sm:col-span-3 lg:col-span-1">
              <p className="text-xs font-bold text-kumi-muted">
                Eng zaif mavzu
              </p>
              <p className="text-lg font-black text-kumi-text mt-1">
                {focusTopic
                  ? `${focusTopic.category} – ${focusTopic.avgScore}%`
                  : "Ko'rsatkichlar yaxshi 👍"}
              </p>
              <div className="mt-2 h-2 rounded-full bg-black/8 overflow-hidden">
                <div
                  className="h-full rounded-full bg-kumi-coral"
                  style={{
                    width: `${Math.max(0, Math.min(100, 100 - (focusTopic?.avgScore ?? 100)))}%`,
                  }}
                />
              </div>
              <p className="mt-1 text-[11px] font-semibold text-kumi-muted">
                {focusTopic
                  ? "E'tibor talab qiladigan ulush"
                  : "Hozircha alohida zaif mavzu aniqlanmadi"}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-black/10 p-4 shadow-sm">
            <p className="text-sm font-extrabold text-kumi-text mb-3">
              Last 7 Days Score Trend
            </p>

            {analytics?.weeklyTrend?.length ? (
              <div className="space-y-3">
                <div className="flex items-end gap-2 h-28">
                  {analytics.weeklyTrend.map((point) => {
                    const dayLabel = new Date(point.date).toLocaleDateString(
                      "en-US",
                      {
                        weekday: "short",
                      },
                    );
                    const barHeightPx = Math.max(
                      14,
                      Math.round((point.avgScore / 100) * 84),
                    );
                    const dotColor =
                      point.avgScore >= 70
                        ? "bg-kumi-green"
                        : point.avgScore >= 50
                          ? "bg-kumi-yellow"
                          : "bg-kumi-coral";

                    return (
                      <div
                        key={point.date}
                        className="flex-1 flex flex-col items-center gap-1"
                      >
                        <div className="text-[10px] font-black text-kumi-text inline-flex items-center gap-1">
                          {point.avgScore}%
                          {bestDay?.date === point.date && <span>⭐</span>}
                        </div>
                        <div className="w-full max-w-9 h-24 bg-kumi-blue/10 rounded-xl p-1 flex items-end">
                          <div
                            className={`w-full rounded-lg ${dotColor}`}
                            style={{ height: `${barHeightPx}px` }}
                          />
                        </div>
                        <div className="text-[10px] font-bold text-kumi-muted">
                          {dayLabel}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {lowDayRecord && (
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-kumi-coral/10 border border-kumi-coral/30 px-3 py-2">
                    <p className="text-xs font-bold text-kumi-muted">
                      Past kun: {worstDay?.avgScore}% · Bu kunni takrorla
                    </p>
                    <KumiButton
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        router.push(
                          `/tests/${(lowDayRecord.testId as any)?._id}`,
                        )
                      }
                    >
                      Takrorlash
                    </KumiButton>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm font-semibold text-kumi-muted">
                Not enough activity yet to show a 7-day trend.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-kumi-yellow/15 border border-kumi-yellow/35 p-4 shadow-sm">
              <p className="text-sm font-extrabold text-kumi-text">
                Bugungi yangi so'zlar
              </p>
              {todayWords.length ? (
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {todayWords.map((word) => (
                    <div
                      key={`${word.english}-${word.uzbek}`}
                      className="rounded-xl bg-white border border-black/8 px-2.5 py-2"
                    >
                      <p className="text-xs font-black text-kumi-text">
                        {word.english}
                      </p>
                      <p className="text-xs font-semibold text-kumi-muted">
                        {word.uzbek}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-semibold text-kumi-muted mt-2">
                  Bugun yangi so'zlar hali yo'q.
                </p>
              )}
            </div>

            <div className="rounded-2xl bg-kumi-blue/10 border border-kumi-blue/30 p-4 space-y-2 shadow-sm">
              <p className="text-sm font-extrabold text-kumi-text">
                Qo'shimcha mashqlar
              </p>
              <KumiButton
                size="sm"
                variant="secondary"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => setShowExtraExercises((prev) => !prev)}
              >
                Qo'shimcha mashqlar berish
              </KumiButton>
              {showExtraExercises && (
                <div className="space-y-1.5">
                  {extraLessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => router.push(`/lessons/${lesson.id}`)}
                      className="w-full text-left rounded-xl bg-white border border-black/8 px-3 py-2 hover:border-kumi-blue/40"
                    >
                      <p className="text-xs font-black text-kumi-text">
                        {lesson.emoji} {lesson.title}
                      </p>
                      <p className="text-[11px] font-semibold text-kumi-muted">
                        Kun {lesson.day} · {lesson.category}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-black/10 p-4 shadow-sm">
            <p className="text-sm font-extrabold text-kumi-text inline-flex items-center gap-2">
              <Shield className="w-4 h-4 text-kumi-blue-dark" />
              Skill badge progress
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {Array.from({ length: Math.max(1, Math.floor(user.xp / 100)) })
                .slice(0, 6)
                .map((_, idx) => (
                  <KumiBadge
                    key={idx}
                    variant="purple"
                    label={badgeFromXP((idx + 1) * 100)}
                  />
                ))}
            </div>
          </div>
        </KumiCard>
      )}

      {/* Big nav buttons */}
      <KumiCard bordered className="bg-white/95 space-y-4">
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          <h2 className="text-2xl font-black text-kumi-text">
            {isParentsMode
              ? "What do you want to do?"
              : "Choose your next adventure! ✨"}
          </h2>
          <KumiBadge
            size="sm"
            variant={isParentsMode ? "blue" : "green"}
            label={isParentsMode ? "Parent Actions" : "Quick Actions"}
            icon={<Sparkles className="w-3.5 h-3.5" />}
          />
        </div>
        <BigButtonNav />
      </KumiCard>

      {/* Recent activity */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          <h2 className="text-2xl font-black text-kumi-text flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-kumi-blue" />
            {isParentsMode ? "Recent Activity" : "Your Latest Wins 🏅"}
          </h2>
          <KumiBadge
            size="sm"
            variant="purple"
            label={`${recent.length} records`}
          />
        </div>

        {recentPreview.length > 0 ? (
          <div className="space-y-3">
            {recentPreview.map((r) => (
              <KumiCard
                key={r._id}
                hoverable
                padding="sm"
                className={`border border-black/8 ${
                  r.score >= 80
                    ? "border-l-4 border-l-kumi-green"
                    : r.score >= 60
                      ? "border-l-4 border-l-kumi-yellow"
                      : "border-l-4 border-l-kumi-coral"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-extrabold text-kumi-text">
                      {r.testId?.title ?? "Test"}
                    </p>
                    <p className="text-sm text-kumi-muted capitalize">
                      {r.testId?.difficulty}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-kumi-text">
                      {r.score}%
                    </p>
                    <p className="text-sm font-bold text-kumi-green-dark">
                      +{r.xpEarned} XP
                    </p>
                  </div>
                </div>
              </KumiCard>
            ))}
          </div>
        ) : (
          <KumiCard bordered className="text-center space-y-2">
            <p className="text-lg font-black text-kumi-text">
              {isParentsMode
                ? "No activity yet"
                : "Hali natija yo'q — birinchi testni boshlaymiz!"}
            </p>
            <p className="text-sm font-semibold text-kumi-muted">
              {isParentsMode
                ? "Child activity will appear here after first completed test."
                : "Dars yoki testni boshlang, natijalar shu yerda ko'rinadi."}
            </p>
            <div className="flex justify-center">
              <KumiButton
                size="sm"
                variant="secondary"
                onClick={() => router.push("/tests")}
              >
                {isParentsMode ? "Go to Tests" : "Testni boshlash"}
              </KumiButton>
            </div>
          </KumiCard>
        )}
      </div>
    </div>
  );
}
