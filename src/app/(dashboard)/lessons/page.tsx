"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock3,
  Crown,
  GraduationCap,
  ListTree,
  Lock,
  MessageCircle,
  Play,
  Rocket,
  Sparkles,
  Star,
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

const UNIT_COLORS = [
  { bg: 'bg-[#58CC02]', bgLight: 'bg-[#58CC02]/20', text: 'text-white', border: 'border-[#58A700]', btn: 'text-[#58CC02] bg-white hover:bg-gray-50', hover: 'hover:bg-[#4CA801]' },
  { bg: 'bg-[#CE82FF]', bgLight: 'bg-[#CE82FF]/20', text: 'text-white', border: 'border-[#A559DB]', btn: 'text-[#CE82FF] bg-white hover:bg-gray-50', hover: 'hover:bg-[#B362E6]' },
  { bg: 'bg-[#00D3E6]', bgLight: 'bg-[#00D3E6]/20', text: 'text-white', border: 'border-[#00A5B5]', btn: 'text-[#00D3E6] bg-white hover:bg-gray-50', hover: 'hover:bg-[#00B4C4]' },
  { bg: 'bg-[#FF9600]', bgLight: 'bg-[#FF9600]/20', text: 'text-white', border: 'border-[#CC7900]', btn: 'text-[#FF9600] bg-white hover:bg-gray-50', hover: 'hover:bg-[#D98000]' },
  { bg: 'bg-[#FF4B4B]', bgLight: 'bg-[#FF4B4B]/20', text: 'text-white', border: 'border-[#CC3C3C]', btn: 'text-[#FF4B4B] bg-white hover:bg-gray-50', hover: 'hover:bg-[#E23B3B]' },
  { bg: 'bg-[#2B70C9]', bgLight: 'bg-[#2B70C9]/20', text: 'text-white', border: 'border-[#1E5294]', btn: 'text-[#2B70C9] bg-white hover:bg-gray-50', hover: 'hover:bg-[#2561B0]' },
];

const PATH_OFFSETS = [
  "translate-x-0",
  "-translate-x-8",
  "-translate-x-14",
  "-translate-x-8",
  "translate-x-0",
  "translate-x-8",
  "translate-x-14",
  "translate-x-8",
];

export default function LessonsPage() {
  const { user } = useAuth();
  const [openPlanUnit, setOpenPlanUnit] = useState<number | null>(null);

  const currentPlan = ((user?.plan as "free" | "pro" | "premium") ?? "free") || "free";
  const completedToday = getTodayLessonsCompleted(user?.id ?? "guest").length;
  const dailyLimit = getLessonLimit(currentPlan);
  const remainingToday = dailyLimit === Infinity ? Infinity : Math.max(0, dailyLimit - completedToday);

  const unitLessonsMap = useMemo(() => {
    const map: Record<number, ReturnType<typeof getLessonsForUnit>> = {};
    for (const unit of KIDS_CURRICULUM_UNITS) {
      map[unit.unit] = getLessonsForUnit(unit.unit);
    }
    return map;
  }, []);

  const [passedLessons, setPassedLessons] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const userScope = user?.id ?? "guest";
    const scorePrefix = `kumi-lesson-score-${userScope}-`;
    const extraPrefix = "kumi-extra-passed-";
    const newPassed: Record<string, boolean> = {};

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(scorePrefix)) {
        const raw = localStorage.getItem(key);
        const num = Number(raw);
        if (!isNaN(num) && num >= 67) {
          newPassed[key.replace(scorePrefix, "")] = true;
        }
      }
      if (key?.startsWith(extraPrefix)) {
        const raw = localStorage.getItem(key);
        if (raw === "true") {
          newPassed[key.replace(extraPrefix, "")] = true;
        }
      }
    }
    setPassedLessons(newPassed);
  }, [user?.id]);

  // Determine active lesson
  const allLessons = KIDS_CURRICULUM_UNITS.flatMap(u => unitLessonsMap[u.unit] || []);
  const activeLessonIndex = allLessons.findIndex(l => !passedLessons[l.id]);
  const activeLessonId = activeLessonIndex >= 0 ? allLessons[activeLessonIndex].id : allLessons[0]?.id;

  return (
    <div className="space-y-6 pb-24 max-w-2xl mx-auto w-full">
      {/* Top Banner */}
      <div className="rounded-3xl border-2 border-kumi-blue/20 bg-gradient-to-r from-kumi-blue/10 via-kumi-yellow/10 to-kumi-green/10 p-5 shadow-sm text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-kumi-text flex items-center justify-center sm:justify-start gap-2">
            <GraduationCap className="w-7 h-7 text-kumi-blue" />
            {CURRICULUM_LEVEL} CEFR Path
          </h1>
          <p className="text-kumi-muted font-bold text-sm mt-1">
            Follow the path to master English!
          </p>
        </div>
        <div className="flex gap-2 text-sm font-semibold">
          <div className="flex flex-col items-center justify-center rounded-2xl bg-white border-2 border-kumi-green/20 px-4 py-2 text-kumi-green-dark">
            <span className="text-xl font-black">{dailyLimit === Infinity ? "∞" : remainingToday}</span>
            <span className="text-[10px] uppercase font-bold text-kumi-muted">Available</span>
          </div>
          {currentPlan !== "premium" && (
            <Link href="/profile" className="flex flex-col items-center justify-center rounded-2xl bg-white border-2 border-kumi-yellow/20 px-3 py-2 text-kumi-yellow-dark hover:bg-yellow-50 transition-colors">
              <Crown className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] uppercase font-bold text-kumi-muted">Upgrade</span>
            </Link>
          )}
        </div>
      </div>

      {/* Path List */}
      <div className="space-y-8 mt-6">
        {KIDS_CURRICULUM_UNITS.map((unit, unitIdx) => {
          const unitLessons = unitLessonsMap[unit.unit] ?? [];
          const isUnitCompleted = unitLessons.length > 0 && unitLessons.every((l) => passedLessons[l.id]);
          const colorTheme = UNIT_COLORS[unitIdx % UNIT_COLORS.length];
          const isPlanOpen = openPlanUnit === unit.unit;

          return (
            <div key={unit.unit} className="relative">
              {/* Unit Header */}
              <div className={`rounded-3xl border-b-4 ${colorTheme.bg} ${colorTheme.border} p-4 sm:p-5 flex items-center justify-between text-white mb-6 relative z-10 shadow-sm`}>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black flex items-center gap-2">
                    Unit {unit.unit}
                    {isUnitCompleted && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-green-500">
                        <Check className="w-4 h-4" strokeWidth={4} />
                      </span>
                    )}
                  </h2>
                  <p className="text-sm font-bold opacity-90 mt-1">
                    {unit.title}
                  </p>
                </div>
                <button
                  onClick={() => setOpenPlanUnit(isPlanOpen ? null : unit.unit)}
                  className={`px-4 py-2 rounded-2xl font-bold uppercase tracking-wide text-sm shadow-[0_4px_0_rgba(0,0,0,0.1)] transition-transform active:translate-y-1 active:shadow-none ${colorTheme.btn}`}
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span className="hidden sm:inline">Guidebook</span>
                  </span>
                </button>
              </div>

              {/* Guidebook expansion */}
              {isPlanOpen && (
                <div className="mb-8 rounded-3xl border-2 border-black/10 bg-white p-5 shadow-sm">
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-kumi-blue/10 p-4">
                      <p className="text-sm font-extrabold text-kumi-blue-dark">Grammar</p>
                      <ul className="mt-2 list-disc pl-5 text-sm font-semibold text-kumi-muted space-y-1">
                        {unit.grammar.map((g) => (
                          <li key={g.point}>
                            <span className="font-black text-kumi-text">{g.point}:</span> {g.explanation}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl bg-kumi-green/10 p-4">
                      <p className="text-sm font-extrabold text-kumi-green-dark">Flow</p>
                      <ul className="mt-2 list-disc pl-5 text-sm font-semibold text-kumi-muted space-y-1">
                        <li>{unit.flow.warmUp}</li>
                        <li>{unit.flow.presentation}</li>
                        <li>{unit.flow.wrapUp}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Nodes Path */}
              <div className="flex flex-col items-center space-y-4 py-4 relative">
                {unitLessons.map((lesson, lessonIdx) => {
                  const isPassed = passedLessons[lesson.id];
                  const isActive = lesson.id === activeLessonId;
                  const isLocked = !isPassed && !isActive;
                  const offsetClass = PATH_OFFSETS[lessonIdx % PATH_OFFSETS.length];

                  let nodeStyles = "";
                  let iconContent = null;

                  if (isPassed) {
                    nodeStyles = `bg-[#FFC800] border-b-[6px] border-[#E5B400] text-white`;
                    iconContent = <Check className="w-8 h-8 opacity-90" strokeWidth={4} />;
                  } else if (isActive) {
                    nodeStyles = `${colorTheme.bg} border-b-[6px] ${colorTheme.border} text-white ring-4 ring-offset-4 ring-black/10 shadow-xl scale-110`;
                    iconContent = <Star className="w-8 h-8 fill-white/20" strokeWidth={3} />;
                  } else {
                    nodeStyles = `bg-[#E5E5E5] border-b-[6px] border-[#CECECE] text-gray-400`;
                    iconContent = <Lock className="w-6 h-6" strokeWidth={3} />;
                  }

                  return (
                    <div key={lesson.id} className={`w-full flex justify-center`}>
                      <div className={`relative ${offsetClass} transition-transform duraiton-300 hover:scale-105`}>
                        {/* Start Popover for active lesson */}
                        {isActive && (
                          <div className="absolute -top-12 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer z-20">
                            <Link href={`/lessons/${lesson.id}`}>
                              <div className={`px-4 py-2 ${colorTheme.bg} text-white font-black uppercase tracking-wider text-sm rounded-xl shadow-lg whitespace-nowrap`}>
                                Start
                                <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[8px] border-l-transparent border-r-transparent border-t-[${colorTheme.bg.replace('bg-[', '').replace(']', '')}]`} />
                              </div>
                            </Link>
                          </div>
                        )}

                        <Link 
                          href={`/lessons/${lesson.id}`} 
                          className={`
                            block rounded-full w-[72px] h-[72px] sm:w-[80px] sm:h-[80px] 
                            flex items-center justify-center relative active:translate-y-1 active:border-b-0
                            transition-all duration-200 z-10
                            ${nodeStyles}
                          `}
                        >
                          {/* Inner white light ring if active for 3D effect */}
                          {isActive && <div className="absolute inset-0 rounded-full border-t-[4px] border-white/20" />}
                          {isPassed && <div className="absolute inset-0 rounded-full border-t-[4px] border-white/30" />}
                          
                          {/* Crown for completed or Star/Lock */}
                          <div className="relative z-10">
                            {iconContent}
                          </div>
                        </Link>
                        
                        {/* Label */}
                        <div className="opacity-0 hover:opacity-100 absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-white px-3 py-1.5 rounded-xl border-2 border-black/10 text-xs font-bold text-gray-500 whitespace-nowrap shadow-sm pointer-events-none transition-opacity">
                          Day {lesson.day}: {lesson.title}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
