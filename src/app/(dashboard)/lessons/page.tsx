"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Lock,
  Bot,
  Brain,
  Star,
  ChevronRight,
  Sparkles,
  Clock,
  Rocket,
  Layers3,
  TimerReset,
} from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { KumiButton } from "@/components/ui/KumiButton";
import { useAuth } from "@/components/providers/AuthProvider";
import { useDisplayMode } from "@/components/providers/DisplayModeProvider";
import { LESSONS, findLessonByDay } from "@/lib/lessons";

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** Returns timestamp (ms) for 07:00 the day AFTER completedAtMs */
function getNextDayAt7AM(completedAtMs: number): number {
  const d = new Date(completedAtMs);
  d.setDate(d.getDate() + 1);
  d.setHours(7, 0, 0, 0);
  return d.getTime();
}

const MONTH_NAMES = [
  "Yanvar",
  "Fevral",
  "Mart",
  "Aprel",
  "May",
  "Iyun",
  "Iyul",
  "Avgust",
  "Sentabr",
  "Oktabr",
  "Noyabr",
  "Dekabr",
];

function formatUnlockTime(ms: number): string {
  const d = new Date(ms);
  return `${d.getDate()}-${MONTH_NAMES[d.getMonth()]} soat ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

const CATEGORY_COLORS: Record<string, string> = {
  Vocabulary: "bg-kumi-yellow/20 text-kumi-yellow-dark",
  Grammar: "bg-kumi-blue/15 text-kumi-blue-dark",
  Reading: "bg-kumi-green/20 text-kumi-green-dark",
  Alphabet: "bg-purple-100 text-purple-700",
  Numbers: "bg-orange-100 text-orange-700",
};

export default function LessonsPage() {
  const { user, loading } = useAuth();
  const { isParentsMode } = useDisplayMode();
  const [lessonScores, setLessonScores] = useState<Record<string, number>>({});
  const [completionTimes, setCompletionTimes] = useState<
    Record<string, number>
  >({});
  const [extraPasses, setExtraPasses] = useState<Record<string, boolean>>({});
  const [startedToday, setStartedToday] = useState<string[]>([]);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const userScope = user?.id ?? "guest";

  // Load scores, extra passes, and started today
  useEffect(() => {
    if (typeof window === "undefined" || loading) return;
    const scorePrefix = `kumi-lesson-score-${userScope}-`;
    const extraPrefix = "kumi-extra-passed-";
    const scores: Record<string, number> = {};
    const extra: Record<string, boolean> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(scorePrefix)) {
        const val = localStorage.getItem(k);
        const num = Number(val);
        if (!isNaN(num)) scores[k.replace(scorePrefix, "")] = num;
      }
      if (k?.startsWith(extraPrefix)) {
        const val = localStorage.getItem(k);
        if (val === "true") extra[k.replace(extraPrefix, "")] = true;
      }
    }
    setLessonScores(scores);
    setExtraPasses(extra);
    const timePrefix = `kumi-lesson-completed-at-${userScope}-`;
    const times: Record<string, number> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(timePrefix)) {
        const val = localStorage.getItem(k);
        const num = Number(val);
        if (!isNaN(num)) times[k.replace(timePrefix, "")] = num;
      }
    }
    // Backfill missing completion timestamps so the 07:00 unlock timer stops moving every refresh
    const isPassed = (lessonId: string) =>
      (scores[lessonId] ?? 0) >= 67 || extra[lessonId] === true;
    const passedIds = new Set([
      ...Object.keys(scores),
      ...Object.keys(extra),
    ]);
    const missingCompletedAt = Array.from(passedIds).filter(
      (lessonId) => isPassed(lessonId) && times[lessonId] === undefined,
    );
    if (missingCompletedAt.length > 0) {
      const now = Date.now();
      const updatedTimes = { ...times };
      missingCompletedAt.forEach((lessonId) => {
        updatedTimes[lessonId] = now;
        window.localStorage.setItem(`${timePrefix}${lessonId}`, String(now));
      });
      setCompletionTimes(updatedTimes);
    } else {
      setCompletionTimes(times);
    }
    const key = `kumi-lessons-started-${userScope}-${todayKey()}`;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) setStartedToday(JSON.parse(raw) as string[]);
      else setStartedToday([]);
    } catch {
      /* ignore */
    }
  }, [loading, userScope]);

  const { completedDays, unlockedDay, nextUnlockAt } = useMemo(() => {
    const isPassed = (lessonId: string) =>
      (lessonScores[lessonId] ?? 0) >= 67 || extraPasses[lessonId] === true;
    const completed: number[] = [];
    let unlocked = 1;
    let nextLock: number | null = null;
    for (let day = 1; day <= 30; day++) {
      const lesson = findLessonByDay(day);
      if (!lesson) break;
      if (!isPassed(lesson.id)) break;
      completed.push(day);
      // If no timestamp saved, treat completion as right now → require 24h wait
      const completedAt = completionTimes[lesson.id] ?? Date.now();
      const nextUnlock = getNextDayAt7AM(completedAt);
      if (Date.now() >= nextUnlock) {
        unlocked = day + 1;
      } else {
        nextLock = nextUnlock;
        break;
      }
    }
    return {
      completedDays: completed,
      unlockedDay: Math.min(unlocked, 30),
      nextUnlockAt: nextLock,
    };
  }, [lessonScores, completionTimes, extraPasses]);

  const currentDay = unlockedDay;

  // True when currentDay is already completed but 24h timer hasn't elapsed yet
  const isWaitingForNextDay =
    nextUnlockAt !== null && completedDays.includes(currentDay);

  const todayLesson = useMemo(
    () =>
      !isWaitingForNextDay && currentDay ? findLessonByDay(currentDay) : null,
    [isWaitingForNextDay, currentDay],
  );

  const nextDayLesson = useMemo(
    () => (isWaitingForNextDay ? findLessonByDay(unlockedDay + 1) : null),
    [isWaitingForNextDay, unlockedDay],
  );

  // Selected day preview (defaults to today)
  const previewDay = selectedDay ?? currentDay ?? 1;
  const previewLesson = useMemo(
    () => findLessonByDay(previewDay),
    [previewDay],
  );
  const isPreviewLocked = previewDay > currentDay;

  const markStarted = (lessonId: string) => {
    if (startedToday.includes(lessonId) || typeof window === "undefined")
      return;
    const updated = [...startedToday, lessonId];
    setStartedToday(updated);
    window.localStorage.setItem(
      `kumi-lessons-started-${userScope}-${todayKey()}`,
      JSON.stringify(updated),
    );
  };

  const streak = useMemo(() => {
    if (!currentDay) return 0;
    let count = 0;
    for (let d = currentDay - 1; d >= 1; d--) {
      const lesson = findLessonByDay(d);
      if (lesson && lessonScores[lesson.id] !== undefined) count++;
      else break;
    }
    return count;
  }, [currentDay, lessonScores]);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="rounded-3xl border-2 border-kumi-blue/20 bg-gradient-to-r from-kumi-blue/10 via-kumi-yellow/10 to-kumi-green/10 p-5">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h1 className="text-4xl font-black text-kumi-text flex items-center gap-2">
              <Rocket className="w-8 h-8 text-kumi-blue" />
              {isParentsMode
                ? "30 Kunlik Ingliz Tili"
                : "30 Kunlik Ingliz Tili 🇬🇧"}
            </h1>
            <p className="text-kumi-muted font-semibold mt-1">
              {isParentsMode
                ? "Har kuni kichik, sodda va qiziqarli dars"
                : "Har kuni kichik, sodda va qiziqarli dars! ✨"}
            </p>
          </div>
          <KumiBadge
            variant="blue"
            size="sm"
            label="Daily Learning Plan"
            icon={<Sparkles className="w-3.5 h-3.5" />}
          />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <KumiCard bordered className="py-3 px-4">
          <p className="text-xs font-extrabold text-kumi-blue-dark inline-flex items-center gap-1 uppercase tracking-wide">
            <Layers3 className="w-3.5 h-3.5" />
            Bugungi kun
          </p>
          <p className="text-3xl font-black text-kumi-blue mt-1">
            {currentDay ?? "—"}
          </p>
        </KumiCard>
        <KumiCard bordered className="py-3 px-4">
          <p className="text-xs font-extrabold text-kumi-green-dark inline-flex items-center gap-1 uppercase tracking-wide">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Tugatildi
          </p>
          <p className="text-3xl font-black text-kumi-green mt-1">
            {completedDays.length}
          </p>
        </KumiCard>
        <KumiCard bordered className="py-3 px-4">
          <p className="text-xs font-extrabold text-kumi-coral-dark inline-flex items-center gap-1 uppercase tracking-wide">
            <TimerReset className="w-3.5 h-3.5" />
            Streak
          </p>
          <p className="text-3xl font-black text-kumi-coral mt-1">{streak}🔥</p>
        </KumiCard>
      </div>

      {/* Waiting for next day banner */}
      {isWaitingForNextDay && nextUnlockAt && (
        <div className="rounded-3xl border-2 border-kumi-blue/30 bg-kumi-blue/8 p-5 flex items-start gap-4">
          <Clock className="w-8 h-8 text-kumi-blue-dark shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-extrabold text-kumi-text">
              {isParentsMode ? "Keyingi dars vaqti" : "Keyingi dars ertaga! ⏰"}
            </p>
            <p className="text-sm font-semibold text-kumi-muted mt-1">
              Bugungi darsni tugatdingiz! Keyingi dars{" "}
              <strong className="text-kumi-blue-dark">
                {formatUnlockTime(nextUnlockAt)}
              </strong>{" "}
              da ochiladi.
            </p>
            {nextDayLesson && (
              <p className="text-xs font-bold text-kumi-muted mt-2">
                Keyingi: {nextDayLesson.emoji} {nextDayLesson.title}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Today's lesson hero card */}
      {todayLesson && (
        <div className="rounded-3xl bg-gradient-to-br from-kumi-blue/10 via-kumi-blue/5 to-transparent border-2 border-kumi-blue/25 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-kumi-blue-dark" />
            <span className="text-xs font-extrabold text-kumi-blue-dark uppercase tracking-wide">
              Bugungi dars — Kun {currentDay} / 30
            </span>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-5xl">{todayLesson.emoji}</span>
            <div className="flex-1">
              <p className="text-xl font-black text-kumi-text">
                {todayLesson.title}
              </p>
              <p className="text-sm font-semibold text-kumi-muted mt-0.5">
                {todayLesson.goal}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-kumi-yellow/25 text-kumi-yellow-dark">
                  📚 {todayLesson.words.length} ta yangi so'z
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-kumi-green/20 text-kumi-green-dark">
                  📖 Reading
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-kumi-blue/15 text-kumi-blue-dark">
                  📘 {todayLesson.grammar.title}
                </span>
              </div>
            </div>
          </div>
          <Link
            href={`/lessons/${todayLesson.id}`}
            onClick={() => markStarted(todayLesson.id)}
          >
            <KumiButton
              variant="primary"
              icon={<BookOpen className="w-4 h-4" />}
            >
              {isParentsMode ? "Darsni Boshlash" : "Darsni Boshlash! 🚀"}
            </KumiButton>
          </Link>
        </div>
      )}

      {/* 30-day calendar grid */}
      <KumiCard bordered className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-kumi-yellow-dark" />
            <p className="font-extrabold text-kumi-text">30 Kunlik Reja</p>
          </div>
          <span className="text-xs font-bold text-kumi-muted">
            {completedDays.length} / 30 bajarildi
          </span>
        </div>

        {/* Progress bar */}
        <div className="rounded-full bg-black/8 h-3 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-kumi-green to-kumi-blue transition-all duration-500"
            style={{
              width: `${Math.round((completedDays.length / 30) * 100)}%`,
            }}
          />
        </div>

        {/* Day grid */}
        <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-10 gap-2">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
            const lesson = findLessonByDay(d);
            const isToday = d === currentDay;
            const isDone = completedDays.includes(d);
            const isFuture = d > unlockedDay;
            const isUnlocked = d <= unlockedDay;
            const isTimeLocked =
              nextUnlockAt !== null &&
              completedDays.includes(d) &&
              d === unlockedDay;
            const isSelected = d === previewDay;
            return (
              <button
                key={d}
                onClick={() => {
                  if (isUnlocked) setSelectedDay(d);
                }}
                title={lesson?.title ?? `Kun ${d}`}
                disabled={!isUnlocked}
                className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center text-xs font-extrabold transition-all ${
                  isSelected
                    ? "ring-2 ring-offset-1 ring-kumi-blue scale-110 z-10"
                    : ""
                } ${
                  isToday
                    ? "bg-kumi-blue text-white shadow-md"
                    : isDone
                      ? "bg-kumi-green/30 text-kumi-green-dark"
                      : isFuture
                        ? "bg-black/5 text-kumi-muted/50"
                        : "bg-black/5 text-kumi-muted"
                } ${isUnlocked ? "cursor-pointer" : "cursor-not-allowed"}`}
              >
                <span>{d}</span>
                {isDone && !isTimeLocked && (
                  <CheckCircle2 className="w-2.5 h-2.5 absolute bottom-1" />
                )}
                {isTimeLocked && (
                  <Clock className="w-2.5 h-2.5 absolute bottom-1 text-kumi-blue-dark" />
                )}
                {isFuture && (
                  <Lock className="w-2 h-2 absolute bottom-1 opacity-40" />
                )}
              </button>
            );
          })}
        </div>
      </KumiCard>

      {/* Preview panel for selected/today day */}
      {previewLesson && (
        <KumiCard bordered className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{previewLesson.emoji}</span>
              <div>
                <p className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
                  Kun {previewDay}
                </p>
                <p className="font-extrabold text-kumi-text">
                  {previewLesson.title}
                </p>
              </div>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${CATEGORY_COLORS[previewLesson.category] ?? "bg-gray-100 text-gray-600"}`}
            >
              {previewLesson.category}
            </span>
          </div>

          {/* Simple preview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-kumi-yellow/12 border border-kumi-yellow/30 p-3 text-center">
              <p className="text-2xl">📚</p>
              <p className="text-xs font-extrabold text-kumi-yellow-dark mt-1">
                Yangi so'zlar
              </p>
              <p className="text-lg font-black text-kumi-text mt-0.5">
                {previewLesson.words.length}
              </p>
            </div>

            <div className="rounded-2xl bg-kumi-green/12 border border-kumi-green/30 p-3 text-center">
              <p className="text-2xl">📖</p>
              <p className="text-xs font-extrabold text-kumi-green-dark mt-1">
                Reading savol
              </p>
              <p className="text-lg font-black text-kumi-text mt-0.5">
                {previewLesson.reading.questions.length}
              </p>
            </div>

            <div className="rounded-2xl bg-kumi-blue/12 border border-kumi-blue/30 p-3 text-center">
              <p className="text-2xl">🧠</p>
              <p className="text-xs font-extrabold text-kumi-blue-dark mt-1">
                Grammar mavzu
              </p>
              <p className="text-sm font-black text-kumi-text mt-0.5 line-clamp-1">
                {previewLesson.grammar.title}
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 flex-wrap">
            {isPreviewLocked ? (
              <KumiButton
                variant="outline"
                size="sm"
                icon={<Lock className="w-4 h-4" />}
                disabled
              >
                {isParentsMode ? "Hali yopiq" : "Hali yopiq 🔒"}
              </KumiButton>
            ) : (
              <Link
                href={`/lessons/${previewLesson.id}`}
                onClick={() => markStarted(previewLesson.id)}
              >
                <KumiButton
                  variant={previewDay === currentDay ? "primary" : "secondary"}
                  size="sm"
                  icon={<BookOpen className="w-4 h-4" />}
                >
                  {lessonScores[previewLesson.id] !== undefined
                    ? isParentsMode
                      ? "Qayta ko'rish"
                      : "Qayta ko'rish 🔁"
                    : isParentsMode
                      ? "Darsni Boshlash"
                      : "Darsni Boshlash 🚀"}
                </KumiButton>
              </Link>
            )}
            {lessonScores[previewLesson.id] !== undefined && (
              <KumiBadge
                variant="green"
                label={`${lessonScores[previewLesson.id]}% ✓`}
              />
            )}
            {previewDay === currentDay && (
              <Link href={`/lessons/${previewLesson.id}?mode=ai`}>
                <KumiButton
                  variant="outline"
                  size="sm"
                  icon={<Bot className="w-4 h-4" />}
                >
                  {isParentsMode ? "AI o'qituvchi" : "AI o'qituvchi 🤖"}
                </KumiButton>
              </Link>
            )}
          </div>
        </KumiCard>
      )}

      {/* AI Teacher banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 p-5 flex items-start gap-4">
        <div className="text-4xl">🤖</div>
        <div className="flex-1">
          <p className="font-extrabold text-kumi-text">
            {isParentsMode
              ? "AI O'qituvchi"
              : "AI O'qituvchi — har bir darsda! 🌟"}
          </p>
          <p className="text-sm font-semibold text-kumi-muted mt-1">
            {isParentsMode
              ? "Tushunmagan joyingizni AI o'qituvchidan tez so'rang."
              : "Tushunmadingmi? AI o'qituvchidan so'ra! 💬"}
          </p>
          {todayLesson && (
            <div className="mt-3">
              <Link href={`/lessons/${todayLesson.id}?mode=ai`}>
                <KumiButton
                  variant="outline"
                  size="sm"
                  icon={<Bot className="w-4 h-4" />}
                >
                  {isParentsMode
                    ? "Bugungi darsda AI'ni ochish"
                    : "Bugungi darsda AI'ni ochish 🚀"}
                </KumiButton>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
