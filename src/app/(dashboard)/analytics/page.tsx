"use client";

import { useEffect, useState } from "react";
import {
  BarChart2,
  TrendingUp,
  Target,
  Clock3,
  Award,
  Sparkles,
  CalendarDays,
  Gauge,
  Activity,
} from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";
import { ScoreChart } from "@/frontend/components/analytics/ScoreChart";
import { CategoryChart } from "@/frontend/components/analytics/CategoryChart";
import { useAuth } from "@/frontend/components/providers/AuthProvider";

interface AnalyticsData {
  scoreTrend: {
    date: string;
    avgScore: number;
    avgTime: number;
    sessions: number;
  }[];
  categoryBreakdown: { category: string; avgScore: number; sessions: number }[];
  totalSessions: number;
}

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch("/api/analytics");
        if (!response.ok) {
          setData(null);
          return;
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("application/json")) {
          setData(null);
          return;
        }

        const json = await response.json();
        setData(json.data ?? null);
      } catch {
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Weighted average: multiply each day's avg by its session count, divide by total sessions
  const totalSessions = data?.totalSessions ?? 0;

  const avgScore =
    data?.scoreTrend.length && totalSessions > 0
      ? Math.round(
          data.scoreTrend.reduce((s, r) => s + r.avgScore * r.sessions, 0) /
            totalSessions,
        )
      : 0;

  const avgTime =
    data?.scoreTrend.length && totalSessions > 0
      ? Math.round(
          data.scoreTrend.reduce((s, r) => s + r.avgTime * r.sessions, 0) /
            totalSessions,
        )
      : 0;

  const hasData =
    totalSessions > 0 ||
    (data?.scoreTrend.length ?? 0) > 0 ||
    (data?.categoryBreakdown.length ?? 0) > 0;

  const firstScore = data?.scoreTrend?.[0]?.avgScore ?? 0;
  const lastScore =
    data?.scoreTrend?.[data.scoreTrend.length - 1]?.avgScore ?? firstScore;
  const scoreDelta = Math.round(lastScore - firstScore);

  const bestCategory =
    data?.categoryBreakdown && data.categoryBreakdown.length > 0
      ? [...data.categoryBreakdown].sort((a, b) => b.avgScore - a.avgScore)[0]
      : null;

  const avgTimeLabel =
    avgTime >= 60
      ? `${Math.floor(avgTime / 60)}m ${avgTime % 60}s`
      : `${avgTime}s`;

  const activeDays = data?.scoreTrend.length ?? 0;
  const consistency = Math.min(100, Math.round((activeDays / 30) * 100));

  const totalStudySeconds =
    data?.scoreTrend.reduce(
      (sum, row) => sum + row.avgTime * row.sessions,
      0,
    ) ?? 0;
  const totalStudyHours = (totalStudySeconds / 3600).toFixed(1);

  const bestDay =
    data?.scoreTrend && data.scoreTrend.length > 0
      ? [...data.scoreTrend].sort((a, b) => b.avgScore - a.avgScore)[0]
      : null;

  const weakestCategory =
    data?.categoryBreakdown && data.categoryBreakdown.length > 0
      ? [...data.categoryBreakdown].sort((a, b) => a.avgScore - b.avgScore)[0]
      : null;

  const masteryLabel =
    avgScore >= 85
      ? "Excellent"
      : avgScore >= 70
        ? "Strong"
        : avgScore >= 55
          ? "Growing"
          : "Starter";

  return (
    <div className="relative space-y-8 animate-slide-up pb-24 max-w-5xl mx-auto w-full">
      <div className="pointer-events-none absolute -top-8 -right-10 w-40 h-40 rounded-full bg-[#1CB0F6]/15 blur-3xl" />
      <div className="pointer-events-none absolute top-56 -left-8 w-36 h-36 rounded-full bg-[#FFC800]/20 blur-3xl" />

      <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-8 shadow-[0_8px_0_#E5E5E5] relative overflow-hidden flex flex-col md:flex-row items-center md:items-start justify-between gap-6 transform transition-all hover:-translate-y-1">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#1CB0F6]/10 rounded-bl-full pointer-events-none" />
        <div className="absolute bottom-0 right-20 w-32 h-32 bg-[#CE82FF]/10 rounded-tl-full pointer-events-none" />
        <div className="flex-1 text-center md:text-left z-10">
          <div className="inline-flex items-center gap-2 bg-[#1CB0F6] text-white px-4 py-1.5 rounded-xl font-extrabold text-sm uppercase tracking-wide mb-4 shadow-[0_4px_0_#1899D6]">
            <Sparkles className="w-4 h-4" />
            {user ? `${user.name} 's Analytics` : "Personal Analytics"}
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-[#4B4B4B] flex items-center justify-center md:justify-start gap-4 mb-3 leading-tight">
            <BarChart2 className="w-10 h-10 text-[#CE82FF]" />
            My Progress
          </h1>
          <p className="text-[#AFAF00] font-bold text-lg leading-relaxed uppercase tracking-wider">
            Track your improvement over the last 30 days
          </p>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        <div className="rounded-3xl border-2 border-[#1899D6] bg-[#1CB0F6] p-6 shadow-[0_6px_0_#1899D6] flex items-center justify-between gap-3 transform transition-all hover:-translate-y-1">
          <div>
            <p className="text-sm font-extrabold text-white/90 uppercase tracking-widest">
              Total Sessions
            </p>
            <p className="text-4xl font-black text-white leading-tight mt-1">
              {totalSessions}
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl border-4 border-white/20 bg-white/20 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
        </div>

        <div className="rounded-3xl border-2 border-[#E5B400] bg-[#FFC800] p-6 shadow-[0_6px_0_#E5B400] flex items-center justify-between gap-3 transform transition-all hover:-translate-y-1">
          <div>
            <p className="text-sm font-extrabold text-white/90 uppercase tracking-widest">
              Average Score
            </p>
            <p className="text-4xl font-black text-white leading-tight mt-1">
              {avgScore}%
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl border-4 border-white/20 bg-white/20 flex items-center justify-center">
            <Award className="w-8 h-8 text-white" />
          </div>
        </div>

        <div className="rounded-3xl border-2 border-[#4CA801] bg-[#58CC02] p-6 shadow-[0_6px_0_#4CA801] flex items-center justify-between gap-3 transform transition-all hover:-translate-y-1">
          <div>
            <p className="text-sm font-extrabold text-white/90 uppercase tracking-widest">
              Avg Time / Test
            </p>
            <p className="text-4xl font-black text-white leading-tight mt-1">
              {avgTimeLabel}
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl border-4 border-white/20 bg-white/20 flex items-center justify-center">
            <Clock3 className="w-8 h-8 text-white" />
          </div>
        </div>

        <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-[0_6px_0_#E5E5E5] flex items-center justify-between gap-3 transform transition-all hover:-translate-y-1 group">
          <div>
            <p className="text-sm font-extrabold text-[#AFAF00] uppercase tracking-widest">
              Consistency
            </p>
            <p className="text-4xl font-black text-[#4B4B4B] leading-tight mt-1 group-hover:text-[#CE82FF] transition-colors">
              {consistency}%
            </p>
            <p className="text-xs text-[#AFAF00] font-bold mt-1">
              {activeDays} / 30 days active
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-[#CE82FF]/10 flex items-center justify-center">
            <CalendarDays className="w-8 h-8 text-[#CE82FF]" />
          </div>
        </div>

        <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-[0_6px_0_#E5E5E5] flex items-center justify-between gap-3 transform transition-all hover:-translate-y-1 group">
          <div>
            <p className="text-sm font-extrabold text-[#AFAF00] uppercase tracking-widest">
              Mastery Level
            </p>
            <p className="text-4xl font-black text-[#4B4B4B] leading-tight mt-1 group-hover:text-[#FF4B4B] transition-colors">
              {masteryLabel}
            </p>
            <p className="text-xs text-[#AFAF00] font-bold mt-1">
              Based on avg score {avgScore}%
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-[#FF4B4B]/10 flex items-center justify-center">
            <Gauge className="w-8 h-8 text-[#FF4B4B]" />
          </div>
        </div>

        <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-[0_6px_0_#E5E5E5] flex items-center justify-between gap-3 transform transition-all hover:-translate-y-1 group">
          <div>
            <p className="text-sm font-extrabold text-[#AFAF00] uppercase tracking-widest">
              Study Time
            </p>
            <p className="text-4xl font-black text-[#4B4B4B] leading-tight mt-1 group-hover:text-[#1CB0F6] transition-colors">
              {totalStudyHours}h
            </p>
            <p className="text-xs text-[#AFAF00] font-bold mt-1">
              Last 30 days total
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-[#1CB0F6]/10 flex items-center justify-center">
            <Activity className="w-8 h-8 text-[#1CB0F6]" />
          </div>
        </div>
      </div>

      {!loading && hasData && (
        <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-[0_6px_0_#E5E5E5] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#1CB0F6]" />
            <p className="text-base font-black text-[#4B4B4B] uppercase tracking-wide">
              Quick Insights
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div
              className={`px-4 py-2 rounded-xl text-sm font-black border-2 uppercase tracking-wide ${
                scoreDelta >= 0
                  ? "bg-[#58CC02]/10 text-[#58CC02] border-[#58CC02]/20"
                  : "bg-[#FF4B4B]/10 text-[#FF4B4B] border-[#FF4B4B]/20"
              }`}
            >
              {scoreDelta >= 0
                ? `Score trend: +${scoreDelta}%`
                : `Score trend: ${scoreDelta}%`}
            </div>
            {bestCategory && (
              <div className="px-4 py-2 rounded-xl text-sm font-black border-2 border-[#FFC800]/20 bg-[#FFC800]/10 text-[#FFC800] uppercase tracking-wide">
                Best: {bestCategory.category} (
                {Math.round(bestCategory.avgScore)}%)
              </div>
            )}
            {weakestCategory && (
              <div className="px-4 py-2 rounded-xl text-sm font-black border-2 border-[#FF4B4B]/20 bg-[#FF4B4B]/10 text-[#FF4B4B] uppercase tracking-wide">
                Focus: {weakestCategory.category} (
                {Math.round(weakestCategory.avgScore)}%)
              </div>
            )}
          </div>
        </div>
      )}

      {!loading && hasData && bestDay && (
        <div className="rounded-3xl border-2 border-[#4CA801] bg-[#58CC02]/10 p-6 shadow-sm flex items-start gap-4">
          <Award className="w-8 h-8 text-[#58CC02] shrink-0" />
          <div>
            <p className="font-default text-xl font-black text-[#4B4B4B]">
              Top performance day
            </p>
            <p className="text-sm font-bold text-[#AFAF00] uppercase tracking-wide mt-1">
              {bestDay.date}: {bestDay.avgScore}% average with{" "}
              {bestDay.sessions} session(s).
            </p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          <div className="h-80 rounded-3xl bg-black/5 animate-pulse" />
          <div className="h-60 rounded-3xl bg-black/5 animate-pulse" />
        </div>
      ) : !hasData ? (
        <div className="rounded-3xl border-2 border-[#E5E5E5] bg-[#F7F7F7] text-center p-12 shadow-sm">
          <p className="text-5xl mb-4">📊</p>
          <p className="text-2xl font-black text-[#4B4B4B]">No analytics yet</p>
          <p className="text-[#AFAF00] font-bold mt-2 uppercase tracking-wide">
            Complete a few tests to see your score trends and category stats.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Score Trend */}
            <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-[0_6px_0_#E5E5E5] group hover:-translate-y-1 transition-transform">
              <h3 className="flex items-center gap-2 mb-6 text-xl font-black text-[#4B4B4B]">
                <TrendingUp className="w-6 h-6 text-[#1CB0F6]" />
                Score Trend (Last 30 Days)
              </h3>
              <ScoreChart data={data?.scoreTrend ?? []} />
            </div>

            {/* Category Breakdown */}
            <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-[0_6px_0_#E5E5E5] group hover:-translate-y-1 transition-transform">
              <h3 className="flex items-center gap-2 mb-6 text-xl font-black text-[#4B4B4B]">
                <Target className="w-6 h-6 text-[#58CC02]" />
                Score by Category
              </h3>
              <CategoryChart data={data?.categoryBreakdown ?? []} />
            </div>
          </div>

          {/* Tips section */}
          {avgScore < 70 && totalSessions > 0 && (
            <div className="rounded-3xl border-2 border-[#E5B400] bg-[#FFC800]/10 p-6 shadow-sm">
              <h3 className="font-black text-[#4B4B4B] text-xl mb-3 flex items-center gap-2">
                💡 Tips for you
              </h3>
              <ul className="space-y-2 text-[#4B4B4B] font-bold text-base list-disc list-inside">
                <li>Try easy tests first to build confidence!</li>
                <li>
                  Practice daily to maintain your streak and get XP bonuses.
                </li>
                <li>Focus on categories where your score is below 70%.</li>
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
