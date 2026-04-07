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
import { KumiCard, KumiCardTitle } from "@/components/ui/KumiCard";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { ScoreChart } from "@/components/analytics/ScoreChart";
import { CategoryChart } from "@/components/analytics/CategoryChart";
import { useAuth } from "@/components/providers/AuthProvider";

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
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-4xl font-black text-kumi-text flex items-center gap-3">
            <BarChart2 className="w-9 h-9 text-kumi-blue" />
            My Progress
          </h1>
          <p className="text-kumi-muted font-semibold mt-1">
            Track your improvement over the last 30 days
          </p>
        </div>
        <KumiBadge
          variant="blue"
          label={user ? `${user.name}'s analytics` : "Personal analytics"}
          icon={<Sparkles className="w-3.5 h-3.5" />}
        />
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <KumiCard
          variant="blue"
          bordered
          className="flex items-center justify-between gap-3"
        >
          <div>
            <p className="text-sm font-bold text-white/80">Total Sessions</p>
            <p className="text-4xl font-black text-white leading-tight mt-1">
              {totalSessions}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
        </KumiCard>

        <KumiCard
          variant="yellow"
          bordered
          className="flex items-center justify-between gap-3"
        >
          <div>
            <p className="text-sm font-bold text-kumi-muted">Average Score</p>
            <p className="text-4xl font-black text-kumi-text leading-tight mt-1">
              {avgScore}%
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-kumi-yellow/40 flex items-center justify-center">
            <Award className="w-6 h-6 text-kumi-yellow-dark" />
          </div>
        </KumiCard>

        <KumiCard
          variant="green"
          bordered
          className="flex items-center justify-between gap-3"
        >
          <div>
            <p className="text-sm font-bold text-kumi-muted">Avg Time / Test</p>
            <p className="text-4xl font-black text-kumi-text leading-tight mt-1">
              {avgTimeLabel}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-kumi-green/40 flex items-center justify-center">
            <Clock3 className="w-6 h-6 text-kumi-green-dark" />
          </div>
        </KumiCard>

        <KumiCard bordered className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-kumi-muted">Consistency</p>
            <p className="text-4xl font-black text-kumi-text leading-tight mt-1">
              {consistency}%
            </p>
            <p className="text-xs text-kumi-muted font-semibold mt-1">
              {activeDays} / 30 days active
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-kumi-blue/10 flex items-center justify-center">
            <CalendarDays className="w-6 h-6 text-kumi-blue" />
          </div>
        </KumiCard>

        <KumiCard bordered className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-kumi-muted">Mastery Level</p>
            <p className="text-4xl font-black text-kumi-text leading-tight mt-1">
              {masteryLabel}
            </p>
            <p className="text-xs text-kumi-muted font-semibold mt-1">
              Based on avg score {avgScore}%
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-kumi-yellow/30 flex items-center justify-center">
            <Gauge className="w-6 h-6 text-kumi-yellow-dark" />
          </div>
        </KumiCard>

        <KumiCard bordered className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-kumi-muted">Study Time</p>
            <p className="text-4xl font-black text-kumi-text leading-tight mt-1">
              {totalStudyHours}h
            </p>
            <p className="text-xs text-kumi-muted font-semibold mt-1">
              Last 30 days total
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-kumi-green/20 flex items-center justify-center">
            <Activity className="w-6 h-6 text-kumi-green-dark" />
          </div>
        </KumiCard>
      </div>

      {!loading && hasData && (
        <KumiCard
          bordered
          className="flex items-center justify-between gap-3 flex-wrap"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-kumi-blue" />
            <p className="text-sm font-extrabold text-kumi-text">
              Quick Insights
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <KumiBadge
              variant={scoreDelta >= 0 ? "green" : "coral"}
              size="sm"
              label={
                scoreDelta >= 0
                  ? `Score trend: +${scoreDelta}%`
                  : `Score trend: ${scoreDelta}%`
              }
            />
            {bestCategory && (
              <KumiBadge
                variant="yellow"
                size="sm"
                label={`Best category: ${bestCategory.category} (${Math.round(bestCategory.avgScore)}%)`}
              />
            )}
            {weakestCategory && (
              <KumiBadge
                variant="coral"
                size="sm"
                label={`Focus next: ${weakestCategory.category} (${Math.round(weakestCategory.avgScore)}%)`}
              />
            )}
          </div>
        </KumiCard>
      )}

      {!loading && hasData && bestDay && (
        <KumiCard variant="green" bordered className="flex items-start gap-3">
          <Award className="w-5 h-5 text-kumi-green-dark shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold text-kumi-text">Top performance day</p>
            <p className="text-sm font-semibold text-kumi-muted">
              {bestDay.date}: {bestDay.avgScore}% average with{" "}
              {bestDay.sessions} session(s).
            </p>
          </div>
        </KumiCard>
      )}

      {loading ? (
        <div className="space-y-4">
          <div className="h-80 rounded-3xl bg-black/5 animate-pulse" />
          <div className="h-60 rounded-3xl bg-black/5 animate-pulse" />
        </div>
      ) : !hasData ? (
        <KumiCard bordered className="text-center py-12">
          <p className="text-5xl mb-2">📊</p>
          <p className="text-2xl font-black text-kumi-text">No analytics yet</p>
          <p className="text-kumi-muted font-semibold mt-1">
            Complete a few tests to see your score trends and category stats.
          </p>
        </KumiCard>
      ) : (
        <>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {/* Score Trend */}
            <KumiCard padding="md" bordered>
              <KumiCardTitle className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-kumi-blue" />
                Score Trend (Last 30 Days)
              </KumiCardTitle>
              <ScoreChart data={data?.scoreTrend ?? []} />
            </KumiCard>

            {/* Category Breakdown */}
            <KumiCard padding="md" bordered>
              <KumiCardTitle className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-kumi-green-dark" />
                Score by Category
              </KumiCardTitle>
              <CategoryChart data={data?.categoryBreakdown ?? []} />
            </KumiCard>
          </div>

          {/* Tips section */}
          {avgScore < 70 && totalSessions > 0 && (
            <KumiCard variant="yellow" bordered padding="md">
              <h3 className="font-extrabold text-kumi-text text-lg mb-2">
                💡 Tips for you
              </h3>
              <ul className="space-y-1 text-kumi-text font-semibold text-sm list-disc list-inside">
                <li>Try easy tests first to build confidence!</li>
                <li>
                  Practice daily to maintain your streak and get XP bonuses.
                </li>
                <li>Focus on categories where your score is below 70%.</li>
              </ul>
            </KumiCard>
          )}
        </>
      )}
    </div>
  );
}
