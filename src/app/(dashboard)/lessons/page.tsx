"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock3,
  GraduationCap,
  ListTree,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { KumiButton } from "@/components/ui/KumiButton";
import { useAuth } from "@/components/providers/AuthProvider";
import { getLessonLimit, getTodayLessonsCompleted } from "@/lib/lesson-limits";
import { CURRICULUM_LEVEL, KIDS_CURRICULUM_UNITS } from "@/lib/kids-curriculum";
import { findLessonByDay } from "@/lib/lessons";

function getUnitDayRange(unit: number) {
  const totalUnits = KIDS_CURRICULUM_UNITS.length;
  const totalDays = 30;
  const startDay = Math.floor(((unit - 1) * totalDays) / totalUnits) + 1;
  const endDay = Math.floor((unit * totalDays) / totalUnits);
  return { startDay, endDay };
}

function getLessonsForUnit(unit: number) {
  const { startDay, endDay } = getUnitDayRange(unit);
  const lessons: {
    day: number;
    id: string;
    title: string;
    emoji: string;
    category: string;
  }[] = [];

  for (let day = startDay; day <= endDay; day++) {
    const lesson = findLessonByDay(day);
    if (!lesson) continue;
    lessons.push({
      day,
      id: lesson.id,
      title: lesson.title,
      emoji: lesson.emoji,
      category: lesson.category,
    });
  }

  return lessons;
}

export default function LessonsPage() {
  const { user } = useAuth();
  const [openUnit, setOpenUnit] = useState<number>(1);
  const [openPlanUnit, setOpenPlanUnit] = useState<number | null>(null);

  const currentPlan =
    ((user?.plan as "free" | "pro" | "premium") ?? "free") || "free";
  const completedToday = getTodayLessonsCompleted(user?.id ?? "guest").length;
  const dailyLimit = getLessonLimit(currentPlan);
  const remainingToday =
    dailyLimit === Infinity
      ? Infinity
      : Math.max(0, dailyLimit - completedToday);

  const firstLesson = findLessonByDay(1);

  const unitLessonsMap = useMemo(() => {
    const map: Record<number, ReturnType<typeof getLessonsForUnit>> = {};
    for (const unit of KIDS_CURRICULUM_UNITS) {
      map[unit.unit] = getLessonsForUnit(unit.unit);
    }
    return map;
  }, []);

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="rounded-3xl border-2 border-kumi-blue/20 bg-gradient-to-r from-kumi-blue/10 via-kumi-yellow/10 to-kumi-green/10 p-5 sm:p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl sm:text-4xl font-black text-kumi-text flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-kumi-blue" />
              {CURRICULUM_LEVEL} CEFR · Unit-based Lessons
            </h1>
            <p className="text-kumi-muted font-semibold mt-1">
              Lessons are now simple: open a unit, start a lesson, and follow
              step-by-step learning.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-2xl border border-kumi-blue/25 bg-white/70 px-3 py-1.5">
              <Sparkles className="w-4 h-4 text-kumi-blue-dark" />
              <span className="text-xs font-extrabold text-kumi-blue-dark uppercase tracking-wide">
                Clear flow · Mobile friendly
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-kumi-green/30 bg-kumi-green/10 px-4 py-3 min-w-[220px] shadow-sm">
            <p className="text-xs font-extrabold text-kumi-green-dark uppercase tracking-wide">
              Course Snapshot
            </p>
            <p className="mt-1 text-2xl font-black text-kumi-text">12 Units</p>
            <p className="text-xs font-semibold text-kumi-muted mt-1">
              30 lessons split by units
            </p>
            <div className="mt-2 rounded-xl bg-white/70 px-2.5 py-1 text-[11px] font-bold text-kumi-green-dark inline-flex items-center gap-1.5">
              <Clock3 className="w-3.5 h-3.5" />
              45-60 min per class
            </div>
          </div>
        </div>
      </div>

      <KumiCard bordered className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <p className="text-sm font-extrabold text-kumi-text">
            Subscription in lessons
          </p>
          <KumiBadge
            size="sm"
            variant={
              currentPlan === "premium"
                ? "yellow"
                : currentPlan === "pro"
                  ? "blue"
                  : "gray"
            }
            label={`${currentPlan.toUpperCase()} PLAN`}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm font-semibold text-kumi-muted">
          <div className="rounded-2xl border border-kumi-blue/20 bg-kumi-blue/8 px-3 py-2">
            Today completed:{" "}
            <strong className="text-kumi-text">{completedToday}</strong>
          </div>
          <div className="rounded-2xl border border-kumi-green/25 bg-kumi-green/10 px-3 py-2">
            Limit:{" "}
            <strong className="text-kumi-text">
              {dailyLimit === Infinity ? "Unlimited" : dailyLimit}
            </strong>
          </div>
          <div className="rounded-2xl border border-kumi-yellow/25 bg-kumi-yellow/10 px-3 py-2">
            Available now:{" "}
            <strong className="text-kumi-text">
              {remainingToday === Infinity ? "Unlimited" : remainingToday}
            </strong>
          </div>
        </div>
        {currentPlan !== "premium" && (
          <div className="pt-1">
            <Link href="/profile">
              <KumiButton size="sm" variant="outline">
                Upgrade plan for more lessons
              </KumiButton>
            </Link>
          </div>
        )}
      </KumiCard>

      {firstLesson && (
        <div className="rounded-3xl border-2 border-kumi-green/30 bg-gradient-to-r from-kumi-green/10 via-kumi-blue/10 to-kumi-yellow/10 p-4 sm:p-5 flex items-center justify-between gap-3 flex-wrap">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-kumi-green-dark">
              Quick start
            </p>
            <p className="text-lg font-black text-kumi-text mt-0.5">
              Birinchi darsni hozir boshlang 🚀
            </p>
            <p className="text-xs font-semibold text-kumi-muted mt-1">
              Day 1: {firstLesson.title}
            </p>
          </div>
          <Link href={`/lessons/${firstLesson.id}`}>
            <KumiButton variant="primary" icon={<Rocket className="w-4 h-4" />}>
              Start Learning
            </KumiButton>
          </Link>
        </div>
      )}

      <KumiCard bordered className="space-y-2">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-kumi-blue-dark" />
          <p className="font-extrabold text-kumi-text">How it works now</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm font-semibold text-kumi-muted">
          <p className="rounded-2xl border border-kumi-blue/20 bg-kumi-blue/8 px-3 py-2">
            1) Open a unit
          </p>
          <p className="rounded-2xl border border-kumi-yellow/25 bg-kumi-yellow/10 px-3 py-2">
            2) Pick a lesson from the unit list
          </p>
          <p className="rounded-2xl border border-kumi-green/25 bg-kumi-green/10 px-3 py-2">
            3) Open full teaching plan if needed
          </p>
        </div>
      </KumiCard>

      <div className="space-y-4">
        {KIDS_CURRICULUM_UNITS.map((unit) => {
          const isOpen = openUnit === unit.unit;
          const isPlanOpen = openPlanUnit === unit.unit;
          const unitLessons = unitLessonsMap[unit.unit] ?? [];
          const { startDay, endDay } = getUnitDayRange(unit.unit);
          const startLesson = unitLessons[0];

          return (
            <KumiCard
              key={unit.unit}
              bordered
              className="space-y-3 shadow-sm bg-gradient-to-br from-white via-kumi-blue/5 to-kumi-green/5"
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-kumi-blue/15 border border-kumi-blue/25 inline-flex items-center justify-center text-kumi-blue-dark font-black">
                    U{unit.unit}
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-kumi-text">
                      {unit.title}
                    </h2>
                    <p className="text-xs font-semibold text-kumi-muted">
                      Day {startDay}-{endDay} · {unitLessons.length} lessons
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <KumiBadge
                    size="sm"
                    variant="blue"
                    label={`${CURRICULUM_LEVEL} Level`}
                  />
                  {startLesson && (
                    <Link href={`/lessons/${startLesson.id}`}>
                      <KumiButton
                        size="sm"
                        variant="primary"
                        icon={<Rocket className="w-4 h-4" />}
                        className="w-full sm:w-auto"
                      >
                        Start Unit
                      </KumiButton>
                    </Link>
                  )}
                  <KumiButton
                    size="sm"
                    variant="outline"
                    icon={
                      isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )
                    }
                    onClick={() => setOpenUnit(isOpen ? 0 : unit.unit)}
                    className="w-full sm:w-auto"
                  >
                    {isOpen ? "Hide" : "Open"}
                  </KumiButton>
                </div>
              </div>

              {isOpen && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-kumi-blue/20 bg-white/80 p-3">
                    <p className="text-sm font-extrabold text-kumi-blue-dark inline-flex items-center gap-2">
                      <ListTree className="w-4 h-4" />
                      Lessons in this unit
                    </p>
                    <div className="mt-2 space-y-2">
                      {unitLessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="rounded-2xl border border-black/10 bg-white/90 px-3 py-2.5 flex items-center justify-between gap-2 flex-wrap shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div>
                            <p className="text-sm font-black text-kumi-text inline-flex items-center gap-1.5">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-kumi-yellow/20 border border-kumi-yellow/30">
                                {lesson.emoji}
                              </span>
                              <span>
                                Day {lesson.day}: {lesson.title}
                              </span>
                            </p>
                            <p className="text-xs font-semibold text-kumi-muted mt-0.5">
                              {lesson.category}
                            </p>
                          </div>
                          <Link href={`/lessons/${lesson.id}`}>
                            <KumiButton
                              size="sm"
                              variant="secondary"
                              icon={<BookOpen className="w-4 h-4" />}
                              className="w-full sm:w-auto"
                            >
                              Start
                            </KumiButton>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-kumi-green/25 bg-kumi-green/10 p-3">
                    <p className="text-sm font-extrabold text-kumi-green-dark">
                      Main learning goals
                    </p>
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm font-semibold text-kumi-muted">
                      {unit.objectives.slice(0, 4).map((goal) => (
                        <li key={goal}>{goal}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-kumi-yellow/25 bg-kumi-yellow/10 p-3 flex-wrap">
                    <p className="text-sm font-semibold text-kumi-muted">
                      Teacher view: full methodology and worksheet details
                    </p>
                    <KumiButton
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setOpenPlanUnit(isPlanOpen ? null : unit.unit)
                      }
                    >
                      {isPlanOpen
                        ? "Hide full teaching plan"
                        : "Show full teaching plan"}
                    </KumiButton>
                  </div>

                  {isPlanOpen && (
                    <div className="space-y-3 rounded-2xl border border-kumi-blue/20 bg-kumi-blue/8 p-3">
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wide text-kumi-blue-dark">
                          Grammar Focus
                        </p>
                        <ul className="mt-1.5 list-disc pl-5 text-sm font-semibold text-kumi-muted space-y-1">
                          {unit.grammar.map((g) => (
                            <li key={g.point}>
                              <span className="font-black text-kumi-text">
                                {g.point}:
                              </span>{" "}
                              {g.explanation}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wide text-kumi-blue-dark">
                          Materials Needed
                        </p>
                        <ul className="mt-1.5 list-disc pl-5 text-sm font-semibold text-kumi-muted space-y-1">
                          {unit.materials.map((material) => (
                            <li key={material}>{material}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wide text-kumi-blue-dark">
                          Lesson Flow (45-60 min)
                        </p>
                        <ul className="mt-1.5 list-disc pl-5 text-sm font-semibold text-kumi-muted space-y-1">
                          <li>{unit.flow.warmUp}</li>
                          <li>{unit.flow.presentation}</li>
                          {unit.flow.practice.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                          <li>{unit.flow.funTask}</li>
                          <li>{unit.flow.wrapUp}</li>
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wide text-kumi-blue-dark">
                          Homework & Assessment
                        </p>
                        <ul className="mt-1.5 list-disc pl-5 text-sm font-semibold text-kumi-muted space-y-1">
                          {unit.homework.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <p className="text-sm font-semibold text-kumi-muted mt-2 inline-flex items-start gap-1.5">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 text-kumi-green-dark" />
                          {unit.assessment}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </KumiCard>
          );
        })}
      </div>
    </div>
  );
}
