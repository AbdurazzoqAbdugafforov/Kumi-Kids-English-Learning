"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/frontend/components/providers/AuthProvider";
import { FOOD_ISLAND_LESSONS } from "@/frontend/features/lessons/data/food-island";
import { getCompletedLessonIds } from "@/frontend/features/lessons/progress";

const ALIGNMENTS = [
  "self-center translate-x-0",
  "self-start ml-4 md:ml-0",
  "self-end mr-4 md:mr-0",
  "self-start ml-8 md:ml-4",
  "self-center translate-x-0",
];

export default function LessonsMapPage() {
  const { user } = useAuth();
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    setCompletedIds(getCompletedLessonIds(user?.id));
  }, [user?.id]);

  // Display from top (Boss L5) to bottom (Start L1)
  const mapLessons = [...FOOD_ISLAND_LESSONS].reverse();

  // Highest unlocked lesson index (0-based in chronological order)
  const completedSet = new Set(completedIds);
  const highestUnlockedIndex = FOOD_ISLAND_LESSONS.reduce((acc, lesson, idx) => {
    if (idx === 0) return 0;
    const prevLesson = FOOD_ISLAND_LESSONS[idx - 1];
    return completedSet.has(prevLesson.id) ? Math.max(acc, idx) : acc;
  }, 0);

  const currentLessonId =
    FOOD_ISLAND_LESSONS[highestUnlockedIndex]?.id ?? FOOD_ISLAND_LESSONS[0].id;

  return (
    <div className="w-full min-h-[85vh] rounded-3xl overflow-hidden relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-300 via-sky-200 to-green-100 flex flex-col items-center py-12 px-4 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.1)] border-8 border-sky-400">
      {/* Background Decorations */}
      <div className="absolute top-10 left-[5%] text-7xl opacity-90 animate-bounce blur-[1px]">
        ☁️
      </div>
      <div className="absolute top-40 right-[10%] text-8xl opacity-80 animate-pulse blur-[1px]">
        ⛅
      </div>
      <div className="absolute bottom-60 left-[15%] text-6xl opacity-70 animate-bounce">
        ☁️
      </div>
      <div className="absolute bottom-20 right-[25%] text-7xl opacity-50 animate-pulse blur-[1px]">
        ⛅
      </div>

      <div className="text-center mb-8 relative z-10 w-full">
        <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.3)] mb-4 tracking-wider">
          Food Island
        </h1>
        <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full inline-flex font-bold text-lg md:text-xl text-sky-800 border-2 border-white/50">
          🏆 {completedIds.length} / {FOOD_ISLAND_LESSONS.length} Lessons
          Completed
        </div>
      </div>

      <div className="relative w-full max-w-[400px] flex flex-col justify-end mt-[20px]">
        {/* Winding Path SVG Line */}
        <div className="absolute top-10 bottom-24 w-full flex justify-center z-0 opacity-80 pointer-events-none">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="overflow-visible"
          >
            <path
              d="M 50 5 Q 80 20 60 40 T 40 60 Q 10 80 50 95"
              className="stroke-yellow-400 stroke-[8px] drop-shadow-lg"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="20 20"
            />
          </svg>
        </div>

        {/* Level Nodes */}
        <div className="flex flex-col w-full relative z-10 pb-20 space-y-16 md:space-y-24 justify-end">
          {mapLessons.map((lesson, index) => {
            const chronologicalIndex = lesson.num - 1;
            const locked = chronologicalIndex > highestUnlockedIndex;
            const isCompleted = completedSet.has(lesson.id);
            const isCurrent = !locked && lesson.id === currentLessonId;

            const nodeColor = locked ? "bg-gray-300" : lesson.color;
            const nodeShadow = locked
              ? "shadow-[0_8px_0_#9ca3af]"
              : lesson.shadow;

            return (
              <div
                key={lesson.id}
                className={`relative flex flex-col items-center ${ALIGNMENTS[index % ALIGNMENTS.length]} group`}
              >
                {isCurrent && (
                  <div className="absolute -top-28 flex flex-col items-center z-30 animate-bounce pointer-events-none">
                    <div className="bg-white px-5 py-2 rounded-2xl font-black text-blue-600 shadow-[0_4px_0_#93c5fd] text-xl border-4 border-blue-100 whitespace-nowrap">
                      Start Here!
                    </div>
                    <div className="w-5 h-5 bg-white rotate-45 -mt-3 border-r-4 border-b-4 border-blue-100" />
                    <div className="text-6xl mt-1 drop-shadow-xl">👽</div>
                  </div>
                )}

                <Link
                  href={locked ? "#" : `/lessons/${lesson.id}`}
                  aria-disabled={locked}
                  onClick={(e) => {
                    if (locked) e.preventDefault();
                  }}
                  className={`relative transition-transform duration-200 z-10 flex items-center justify-center ${
                    locked
                      ? "cursor-not-allowed"
                      : "cursor-pointer hover:scale-110 active:translate-y-2"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center rounded-full border-[6px] border-white/70 relative ${nodeColor} ${nodeShadow} ${
                      lesson.isBoss
                        ? "w-36 h-36 md:w-44 md:h-44 !rounded-[3rem] border-yellow-300"
                        : "w-28 h-28 md:w-32 md:h-32"
                    } ${
                      isCurrent
                        ? "ring-8 ring-green-300 ring-offset-4 ring-offset-sky-200"
                        : ""
                    } ${
                      locked
                        ? "grayscale opacity-90 shadow-[0_4px_0_#9ca3af] !border-gray-400"
                        : "active:shadow-none"
                    }`}
                  >
                    <div
                      className={`${
                        lesson.isBoss
                          ? "text-7xl md:text-8xl"
                          : "text-6xl md:text-7xl"
                      } drop-shadow-md`}
                    >
                      {lesson.emoji}
                    </div>

                    {locked && (
                      <div className="absolute -top-2 -right-2 bg-gray-800 w-12 h-12 rounded-full flex items-center justify-center text-white text-xl border-4 border-gray-400 z-20 shadow-[0_4px_0_#374151]">
                        🔒
                      </div>
                    )}

                    {isCompleted && (
                      <div className="absolute -top-2 -right-2 bg-yellow-400 w-11 h-11 rounded-full flex items-center justify-center text-white text-xl border-4 border-white z-20 shadow-md">
                        ⭐
                      </div>
                    )}
                  </div>
                </Link>

                <div
                  className={`mt-5 font-black px-5 py-2 rounded-2xl whitespace-nowrap text-center shadow-lg ${
                    lesson.isBoss
                      ? "text-2xl text-yellow-300 bg-purple-800 border-4 border-purple-600 z-20 relative"
                      : "text-xl text-sky-900 bg-white/90 border-4 border-white"
                  } ${
                    locked
                      ? "text-gray-600 bg-gray-200 border-gray-300 shadow-none"
                      : ""
                  }`}
                >
                  {lesson.num}. {lesson.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
