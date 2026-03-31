"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Bot, ArrowLeft, AlertTriangle } from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiBadge } from "@/components/ui/KumiBadge";
import ExtraLessonTutor from "@/components/lessons/ExtraLessonTutor";
import { findLessonById, LESSONS } from "@/lib/lessons";
import type { LessonContent } from "@/lib/lessons";
import { useDisplayMode } from "@/components/providers/DisplayModeProvider";
import { useAuth } from "@/components/providers/AuthProvider";

function ExtraLessonsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isParentsMode } = useDisplayMode();
  const { user } = useAuth();
  const userScope = user?.id ?? "guest";

  // ?lesson=lessonId (the BLOCKED regular lesson that needs a prerequisite)
  const blockedLessonId = searchParams.get("lesson") ?? "";

  const [selectedLesson, setSelectedLesson] = useState<LessonContent | null>(
    null,
  );
  const [key, setKey] = useState(0); // force remount tutor on retry

  // Find the previous lesson (the prerequisite that the student needs to master)
  const blockedLesson = findLessonById(blockedLessonId);
  const blockedIndex = LESSONS.findIndex((l) => l.id === blockedLessonId);

  // The extra lesson is the PREVIOUS lesson (the one they haven't passed)
  const extraLesson =
    blockedIndex > 0 ? LESSONS[blockedIndex - 1] : (blockedLesson ?? null);

  const alreadyPassed =
    typeof window !== "undefined" && extraLesson
      ? localStorage.getItem(`kumi-extra-passed-${extraLesson.id}`) === "true"
      : false;

  useEffect(() => {
    if (extraLesson) {
      setSelectedLesson(extraLesson);
    }
  }, [extraLesson]);

  const handlePass = (lessonId: string) => {
    // Ensure it's saved (tutor already saves, but safety check)
    if (typeof window !== "undefined") {
      localStorage.setItem(`kumi-extra-passed-${lessonId}`, "true");
      localStorage.setItem(
        `kumi-lesson-completed-at-${userScope}-${lessonId}`,
        String(Date.now()),
      );
    }
    router.push("/lessons");
  };

  const handleRetry = () => {
    setKey((prev) => prev + 1); // remount tutor
  };

  // ─── No lesson parameter ──────────────────────────────────────────────────
  if (!blockedLessonId || !extraLesson) {
    return (
      <div className="max-w-xl mx-auto space-y-6 animate-slide-up">
        <KumiCard bordered className="text-center space-y-3">
          <p className="text-5xl">🤖</p>
          <KumiCardTitle>Extra Lesson topilmadi</KumiCardTitle>
          <p className="text-sm font-semibold text-kumi-muted">
            Qaysi lesson uchun extra mashq qilishini aniqlab bo'lmadi.
          </p>
          <KumiButton onClick={() => router.push("/lessons")}>
            Lessonlarga qaytish
          </KumiButton>
        </KumiCard>
      </div>
    );
  }

  // ─── Already passed ───────────────────────────────────────────────────────
  if (alreadyPassed && !selectedLesson) {
    return (
      <div className="max-w-xl mx-auto space-y-6 animate-slide-up">
        <KumiCard bordered variant="green" className="text-center space-y-3">
          <p className="text-5xl">🎊</p>
          <KumiCardTitle>Siz allaqachon o'tgansiz!</KumiCardTitle>
          <p className="text-sm font-semibold text-kumi-muted">
            Bu extra lessonni avval muvaffaqiyatli yakunlagansiz.
          </p>
          <KumiButton
            variant="secondary"
            onClick={() => router.push("/lessons")}
          >
            Asosiy lessonlarga qaytish
          </KumiButton>
        </KumiCard>
      </div>
    );
  }

  // ─── Main render ──────────────────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-slide-up">
      {/* Page header */}
      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={() => router.push("/lessons")}
          className="flex items-center gap-1 text-sm font-bold text-kumi-muted hover:text-kumi-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Lessonlarga qaytish
        </button>
      </div>

      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <Bot className="w-7 h-7 text-kumi-blue-dark" />
          <h1 className="text-3xl font-black text-kumi-text">
            {isParentsMode ? "Extra Lesson Zone" : "Extra Lesson Zone 🤖"}
          </h1>
          <KumiBadge variant="coral" label="AI O'qituvchi" />
        </div>
        <p className="text-kumi-muted font-semibold mt-1">
          {isParentsMode
            ? "AI o'qituvchi o'quvchiga qo'shimcha dars beradi. 67% dan o'tsa, keyingi asosiy lessonga ruxsat beriladi."
            : "AI seni o'qitadi! 67% dan o'tsang, keyingi lessonga kirasan 🔓"}
        </p>
      </div>

      {/* Info banner about blocked lesson */}
      {blockedLesson && (
        <KumiCard bordered variant="coral" className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-kumi-coral-dark shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold text-kumi-text">
              {isParentsMode
                ? `"${blockedLesson.title}" uchun zarur daraja yetarli emas`
                : `"${blockedLesson.title}" hali yopiq 🔒`}
            </p>
            <p className="text-sm font-semibold text-kumi-muted mt-0.5">
              {isParentsMode
                ? `Avval "${extraLesson.title}" extra lessonini 67% dan o'ting.`
                : `Avval "${extraLesson.title}" extra darsini o't, keyin asosiy lesson ochiladi!`}
            </p>
          </div>
        </KumiCard>
      )}

      {/* Tutor */}
      {selectedLesson && (
        <ExtraLessonTutor
          key={key}
          lesson={selectedLesson}
          onPass={handlePass}
          onRetry={handleRetry}
        />
      )}
    </div>
  );
}

export default function ExtraLessonsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-xl mx-auto space-y-6 animate-slide-up">
          <KumiCard bordered className="text-center space-y-3">
            <p className="text-5xl">🤖</p>
            <KumiCardTitle>Yuklanmoqda...</KumiCardTitle>
          </KumiCard>
        </div>
      }
    >
      <ExtraLessonsPageContent />
    </Suspense>
  );
}
