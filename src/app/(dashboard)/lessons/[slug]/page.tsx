"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LESSONS,
  findLessonById,
  getUnlockedLessonDayByLevel,
} from "@/lib/lessons";
import {
  getLessonLimit,
  getTodayLessonsCompleted,
  recordLessonCompleted,
} from "@/lib/lesson-limits";
import {
  BookOpen,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Volume2,
  Headphones,
  Bot,
  AlertTriangle,
  Brain,
  ChevronRight,
  Sparkles,
  Layers3,
} from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { AiTutorButton } from "@/components/lessons/AiTutor";
import { useAuth } from "@/components/providers/AuthProvider";
import { buildKidsLessonToolkit } from "@/lib/lesson-kids";

type Stage = "learn" | "reading" | "grammar" | "practice" | "result";

const WORD_IMAGE_QUERY_ALIASES: Record<string, string> = {
  ant: "ant insect macro",
  bear: "bear animal",
  cat: "cat animal",
  dog: "dog animal",
  elephant: "elephant animal",
  fish: "fish animal",
  goat: "goat animal",
  horse: "horse animal",
  iguana: "iguana lizard",
  monkey: "monkey animal",
  nest: "bird nest",
  owl: "owl bird",
  panda: "panda animal",
  queen: "queen crown",
  rabbit: "rabbit animal",
  snake: "snake reptile",
  tiger: "tiger animal",
  umbrella: "umbrella",
  whale: "whale ocean",
  zebra: "zebra animal",
  lion: "lion animal",
  bird: "bird animal",
  frog: "frog animal",
  deer: "deer animal",
  duck: "duck bird",
  wolf: "wolf animal",
  one: "number one",
  two: "number two",
  three: "number three",
  four: "number four",
  five: "number five",
  six: "number six",
  seven: "number seven",
  eight: "number eight",
  nine: "number nine",
  ten: "number ten",
};

const WORD_IMAGE_URL_MAP: Record<string, string> = {
  ant: "https://images.unsplash.com/photo-1568265112889-c9d3fc50a26a?auto=format&fit=crop&w=1400&q=80",
  bear: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=1400&q=80",
  cat: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1400&q=80",
  dog: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1400&q=80",
  elephant:
    "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1400&q=80",
  fish: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=1400&q=80",
  goat: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1400&q=80",
  horse:
    "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1400&q=80",
  iguana:
    "https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?auto=format&fit=crop&w=1400&q=80",
  monkey:
    "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=1400&q=80",
  nest: "https://images.unsplash.com/photo-1470093851219-69951fcbb533?auto=format&fit=crop&w=1400&q=80",
  owl: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1400&q=80",
  panda:
    "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1400&q=80",
  queen:
    "https://images.unsplash.com/photo-1562428489-b3bf0f91ab8b?auto=format&fit=crop&w=1400&q=80",
  rabbit:
    "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=1400&q=80",
  snake:
    "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=1400&q=80",
  tiger:
    "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1400&q=80",
  umbrella:
    "https://images.unsplash.com/photo-1525920980995-f8a382bf42c5?auto=format&fit=crop&w=1400&q=80",
  whale:
    "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1400&q=80",
  zebra:
    "https://images.unsplash.com/photo-1526095179574-86e545346ae6?auto=format&fit=crop&w=1400&q=80",
  lion: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1400&q=80",
  bird: "https://images.unsplash.com/photo-1501700493788-fa1a4fc9fe62?auto=format&fit=crop&w=1400&q=80",
  frog: "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=1400&q=80",
  deer: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1400&q=80",
  duck: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=1400&q=80",
  wolf: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1400&q=80",
  one: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1400&q=80",
  two: "https://images.unsplash.com/photo-1518131678677-a2c5bd4f1f1f?auto=format&fit=crop&w=1400&q=80",
  three:
    "https://images.unsplash.com/photo-1461009312844-e80697a81cc7?auto=format&fit=crop&w=1400&q=80",
  four: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1400&q=80",
  five: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1400&q=80",
  six: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1400&q=80",
  seven:
    "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1400&q=80",
  eight:
    "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80",
  nine: "https://images.unsplash.com/photo-1496619684348-41a74a8f3d4f?auto=format&fit=crop&w=1400&q=80",
  ten: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1400&q=80",
};

const WORD_EMOJI_MAP: Record<string, string> = {
  ant: "🐜",
  bear: "🐻",
  cat: "🐱",
  dog: "🐶",
  elephant: "🐘",
  fish: "🐟",
  goat: "🐐",
  horse: "🐴",
  iguana: "🦎",
  monkey: "🐵",
  nest: "🪺",
  owl: "🦉",
  panda: "🐼",
  queen: "👑",
  rabbit: "🐰",
  snake: "🐍",
  tiger: "🐯",
  umbrella: "☂️",
  whale: "🐋",
  zebra: "🦓",
  lion: "🦁",
  bird: "🐦",
  frog: "🐸",
  deer: "🦌",
  duck: "🦆",
  wolf: "🐺",
  one: "1️⃣",
  two: "2️⃣",
  three: "3️⃣",
  four: "4️⃣",
  five: "5️⃣",
  six: "6️⃣",
  seven: "7️⃣",
  eight: "8️⃣",
  nine: "9️⃣",
  ten: "🔟",
};

function hashWordToInt(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getWordEmoji(word: string): string {
  return WORD_EMOJI_MAP[word.toLowerCase()] ?? "📘";
}

function buildLocalFallbackImage(word: string): string {
  const safeWord = word.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const emoji = getWordEmoji(word);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1400' height='900'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#dbeafe'/><stop offset='45%' stop-color='#f5f3ff'/><stop offset='100%' stop-color='#dcfce7'/></linearGradient><filter id='s' x='-20%' y='-20%' width='140%' height='140%'><feDropShadow dx='0' dy='12' stdDeviation='12' flood-color='#0f172a' flood-opacity='0.15'/></filter></defs><rect width='1400' height='900' rx='42' fill='url(#g)'/><circle cx='700' cy='360' r='190' fill='#ffffff' opacity='0.72'/><circle cx='700' cy='360' r='150' fill='#ffffff' opacity='0.9' filter='url(#s)'/><text x='700' y='408' text-anchor='middle' font-size='200'>${emoji}</text><rect x='390' y='640' width='620' height='110' rx='28' fill='#ffffff' opacity='0.88'/><text x='700' y='712' text-anchor='middle' font-size='72' font-family='Nunito, Arial, sans-serif' font-weight='800' fill='#1A1A2E'>${safeWord}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function getWordImageCandidates(word: string): string[] {
  const normalized = word.toLowerCase();
  const query = WORD_IMAGE_QUERY_ALIASES[normalized] ?? `${word} object`;
  const lock = hashWordToInt(normalized);
  const mapped = WORD_IMAGE_URL_MAP[normalized];
  return [
    ...(mapped ? [mapped] : []),
    `https://loremflickr.com/1400/900/${encodeURIComponent(query)}?lock=${lock}`,
    `https://source.unsplash.com/1400x900/?${encodeURIComponent(query)}`,
    `https://loremflickr.com/1400/900/${encodeURIComponent(word)}?lock=${lock + 17}`,
    buildLocalFallbackImage(word),
  ];
}

function extractWordSeed(rawWord?: string): string {
  if (!rawWord) return "word";
  const clean = rawWord
    .replace(/^[A-Z]\s*-\s*/i, "")
    .replace(/["']/g, "")
    .trim();
  const first = clean.split(/\s+/)[0] || clean;
  return first.replace(/[^a-zA-Z-]/g, "") || "word";
}

function getNextDayAt7AM(completedAtMs: number): number {
  const d = new Date(completedAtMs);
  d.setDate(d.getDate() + 1);
  d.setHours(7, 0, 0, 0);
  return d.getTime();
}

const MONTH_NAMES_SLUG = [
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

function formatUnlockTimeSlug(ms: number): string {
  const d = new Date(ms);
  return `${d.getDate()}-${MONTH_NAMES_SLUG[d.getMonth()]} soat ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function LessonDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const userPlan = (user?.plan as "free" | "pro" | "premium") || "free";
  const lesson = findLessonById(params.slug);
  const userScope = user?.id ?? "guest";
  const [unlockedDay, setUnlockedDay] = useState<number | null>(null);
  const [nextUnlockTime, setNextUnlockTime] = useState<number | null>(null);
  const [stage, setStage] = useState<Stage>("learn");
  const [wordIndex, setWordIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);
  const [wordImageAttempt, setWordImageAttempt] = useState(0);
  const [ruTranslationMap, setRuTranslationMap] = useState<
    Record<string, string>
  >({});
  // reading
  const [readingIndex, setReadingIndex] = useState(0);
  const [readingSelected, setReadingSelected] = useState("");
  const [readingScore, setReadingScore] = useState(0);
  const [readingDone, setReadingDone] = useState(false);
  // grammar
  const [grammarIndex, setGrammarIndex] = useState(0);
  const [grammarSelected, setGrammarSelected] = useState("");
  const [grammarScore, setGrammarScore] = useState(0);
  const [grammarDone, setGrammarDone] = useState(false);
  // practice
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [finalPracticeScore, setFinalPracticeScore] = useState<number | null>(
    null,
  );
  const [lessonOverallScore, setLessonOverallScore] = useState<number | null>(
    null,
  );
  const [storyAnswers, setStoryAnswers] = useState<Record<number, string>>({});
  const [matchedTestId, setMatchedTestId] = useState<string | null>(null);
  const [autoRedirectingQuiz, setAutoRedirectingQuiz] = useState(false);
  const [drillPlaying, setDrillPlaying] = useState(false);

  useEffect(() => {
    if (stage !== "result" || !lesson) return;
    const fetchTest = async () => {
      try {
        const res = await fetch(
          `/api/tests?category=${encodeURIComponent(lesson.category)}&difficulty=easy`,
        );
        if (!res.ok) return;
        const json = (await res.json()) as {
          data?: { tests?: { _id: string }[] };
        };
        const tests = json.data?.tests ?? [];
        if (tests.length > 0) setMatchedTestId(tests[0]._id);
      } catch {
        /* ignore */
      }
    };
    void fetchTest();
  }, [stage, lesson]);

  const currentQuestion = useMemo(
    () => lesson?.practice[questionIndex],
    [lesson, questionIndex],
  );
  const currentWord = useMemo(
    () => lesson?.words[wordIndex],
    [lesson, wordIndex],
  );
  const currentWordSeed = useMemo(
    () => extractWordSeed(currentWord?.english),
    [currentWord?.english],
  );
  const currentWordImageCandidates = useMemo(
    () => getWordImageCandidates(currentWordSeed),
    [currentWordSeed],
  );
  const currentWordRu =
    ruTranslationMap[currentWord?.english.toLowerCase() ?? ""] ?? "...";
  const currentWordImage =
    currentWordImageCandidates[
      Math.min(wordImageAttempt, currentWordImageCandidates.length - 1)
    ];
  const currentReadingQ = useMemo(
    () => lesson?.reading.questions[readingIndex],
    [lesson, readingIndex],
  );
  const currentGrammarQ = useMemo(
    () => lesson?.grammar.exercises[grammarIndex],
    [lesson, grammarIndex],
  );

  const relatedLessons = useMemo(() => {
    if (!lesson) return [];
    return LESSONS.filter(
      (item) => item.group === lesson.group && item.id !== lesson.id,
    ).slice(0, 3);
  }, [lesson]);

  const kidsToolkit = useMemo(
    () => (lesson ? buildKidsLessonToolkit(lesson) : null),
    [lesson],
  );

  const totalWords = lesson?.words.length ?? 0;
  const totalQuestions = lesson?.practice.length ?? 0;
  const maxTotalScore = lesson
    ? lesson.reading.questions.length +
      lesson.grammar.exercises.length +
      totalQuestions
    : 1;
  const practiceForResult = finalPracticeScore ?? score;
  const overallPct =
    lessonOverallScore ??
    Math.round(
      ((readingScore + grammarScore + practiceForResult) /
        Math.max(maxTotalScore, 1)) *
        100,
    );
  const passedLesson = overallPct >= 67;
  const storyCorrectCount =
    kidsToolkit?.story.questions.reduce((sum, question, index) => {
      return storyAnswers[index] === question.answer ? sum + 1 : sum;
    }, 0) ?? 0;

  useEffect(() => {
    setWordImageAttempt(0);
    setShowMeaning(false);
  }, [currentWord?.english]);

  useEffect(() => {
    if (!currentWord?.english) return;
    const cacheKey = currentWord.english.toLowerCase();
    if (ruTranslationMap[cacheKey]) return;

    let cancelled = false;
    const translateToRu = async () => {
      try {
        const query = extractWordSeed(currentWord.english);
        const res = await fetch(
          `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ru&dt=t&q=${encodeURIComponent(query)}`,
        );
        if (!res.ok) throw new Error("translation-failed");
        const data = (await res.json()) as any;
        const translated = Array.isArray(data?.[0])
          ? data[0].map((entry: any) => entry?.[0]).join("")
          : "";
        if (!cancelled) {
          setRuTranslationMap((prev) => ({
            ...prev,
            [cacheKey]: translated || query,
          }));
        }
      } catch {
        if (!cancelled) {
          setRuTranslationMap((prev) => ({
            ...prev,
            [cacheKey]: extractWordSeed(currentWord.english),
          }));
        }
      }
    };

    void translateToRu();

    return () => {
      cancelled = true;
    };
  }, [currentWord?.english, ruTranslationMap]);

  useEffect(() => {
    if (typeof window === "undefined" || loading) return;
    const scorePrefix = `kumi-lesson-score-${userScope}-`;
    const timePrefix = `kumi-lesson-completed-at-${userScope}-`;
    const extraPrefix = "kumi-extra-passed-";
    const scores: Record<string, number> = {};
    const completionTimes: Record<string, number> = {};
    const extra: Record<string, boolean> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(scorePrefix)) {
        const raw = localStorage.getItem(key);
        const num = Number(raw);
        if (!isNaN(num)) scores[key.replace(scorePrefix, "")] = num;
      }
      if (key?.startsWith(timePrefix)) {
        const raw = localStorage.getItem(key);
        const num = Number(raw);
        if (!isNaN(num)) completionTimes[key.replace(timePrefix, "")] = num;
      }
      if (key?.startsWith(extraPrefix)) {
        const raw = localStorage.getItem(key);
        if (raw === "true") extra[key.replace(extraPrefix, "")] = true;
      }
    }

    // Backfill missing completion timestamps so the 07:00 unlock window does not shift on every refresh
    const isPassed = (lessonId: string) =>
      (scores[lessonId] ?? 0) >= 67 || extra[lessonId] === true;
    const passedIds = new Set([...Object.keys(scores), ...Object.keys(extra)]);
    const missingCompletedAt = Array.from(passedIds).filter(
      (lessonId) =>
        isPassed(lessonId) && completionTimes[lessonId] === undefined,
    );
    if (missingCompletedAt.length > 0) {
      const now = Date.now();
      missingCompletedAt.forEach((lessonId) => {
        completionTimes[lessonId] = now;
        window.localStorage.setItem(`${timePrefix}${lessonId}`, String(now));
      });
    }

    let completedCount = 0;
    let unlocked = 1;
    let computedNextUnlock: number | null = null;
    for (let day = 1; day <= 30; day++) {
      const dayLesson = LESSONS.find((l) => l.day === day);
      if (!dayLesson) break;
      if (!isPassed(dayLesson.id)) break;
      completedCount += 1;
      // If no timestamp saved, treat completion as right now → require 24h wait
      const completedAt = completionTimes[dayLesson.id] ?? Date.now();
      const nextUnlock = getNextDayAt7AM(completedAt);
      if (Date.now() >= nextUnlock) {
        unlocked = day + 1;
      } else {
        computedNextUnlock = nextUnlock;
        break;
      }
    }

    if (userPlan === "premium") {
      const unlockedByLevel = getUnlockedLessonDayByLevel(user?.level ?? 1);
      setUnlockedDay(Math.min(30, unlockedByLevel));
      setNextUnlockTime(null);
      return;
    }

    if (userPlan === "pro") {
      const dailyLimit = getLessonLimit("pro");
      const completedToday = getTodayLessonsCompleted(userScope).length;
      const remainingToday = Math.max(dailyLimit - completedToday, 0);
      const unlockedForPro = Math.max(
        1,
        Math.min(30, completedCount + remainingToday),
      );
      const unlockedByLevel = getUnlockedLessonDayByLevel(user?.level ?? 1);
      setUnlockedDay(Math.min(unlockedForPro, unlockedByLevel));
      setNextUnlockTime(null);
      return;
    }

    const unlockedByLevel = getUnlockedLessonDayByLevel(user?.level ?? 1);
    setUnlockedDay(Math.min(Math.min(unlocked, 30), unlockedByLevel));
    setNextUnlockTime(computedNextUnlock);
  }, [loading, userScope, userPlan, lessonOverallScore, user?.level]);

  useEffect(() => {
    if (!lesson || stage !== "result" || !matchedTestId || !passedLesson)
      return;
    setAutoRedirectingQuiz(true);
    const timer = setTimeout(() => {
      router.push(`/tests/${matchedTestId}`);
    }, 1300);
    return () => clearTimeout(timer);
  }, [lesson, stage, matchedTestId, passedLesson, router]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!lesson) {
    return (
      <div className="max-w-xl mx-auto space-y-6 animate-slide-up">
        <KumiCard bordered className="text-center">
          <p className="text-5xl mb-3">📚</p>
          <KumiCardTitle>Lesson topilmadi</KumiCardTitle>
          <div className="mt-5">
            <KumiButton onClick={() => router.push("/lessons")}>
              Lessonlarga qaytish
            </KumiButton>
          </div>
        </KumiCard>
      </div>
    );
  }

  if (unlockedDay === null) {
    return (
      <div className="max-w-xl mx-auto space-y-6 animate-slide-up">
        <KumiCard bordered className="text-center py-10">
          <p className="text-3xl mb-2">⏳</p>
          <KumiCardTitle>Dars holati tekshirilmoqda...</KumiCardTitle>
        </KumiCard>
      </div>
    );
  }

  if (lesson.day > unlockedDay) {
    const unlockedByLevel = getUnlockedLessonDayByLevel(user?.level ?? 1);
    const isLevelLocked = lesson.day > unlockedByLevel;
    const dailyLimit = getLessonLimit(userPlan);
    const completedToday = getTodayLessonsCompleted(userScope).length;
    const isLimitLocked =
      dailyLimit !== Infinity &&
      completedToday >= dailyLimit &&
      userPlan !== "free";
    const isTimeLocked =
      !isLevelLocked && userPlan === "free" && nextUnlockTime !== null;
    return (
      <div className="max-w-xl mx-auto space-y-6 animate-slide-up">
        <KumiCard bordered variant="coral" className="text-center">
          <p className="text-5xl mb-3">
            {isLimitLocked ? "🚧" : isTimeLocked ? "⏰" : "🔒"}
          </p>
          <KumiCardTitle>
            {isLimitLocked
              ? "Bugungi limit tugadi"
              : isTimeLocked
                ? "Vaqt kutilmoqda"
                : isLevelLocked
                  ? "Level yetarli emas"
                  : "Bu dars hali yopiq"}
          </KumiCardTitle>
          {isLimitLocked ? (
            <p className="text-sm font-semibold text-kumi-muted mt-2">
              Bugungi dars limitiga yetdingiz. Tarifni oshiring yoki ertaga
              davom eting.
            </p>
          ) : isTimeLocked && nextUnlockTime ? (
            <p className="text-sm font-semibold text-kumi-muted mt-2">
              Bu dars{" "}
              <strong className="text-kumi-text">
                {formatUnlockTimeSlug(nextUnlockTime)}
              </strong>{" "}
              da ochiladi. Har kun soat 07:00 da yangi dars ochiladi.
            </p>
          ) : isLevelLocked ? (
            <p className="text-sm font-semibold text-kumi-muted mt-2">
              Hozirgi levelingiz{" "}
              <strong className="text-kumi-text">{user?.level ?? 1}</strong>.
              Siz uchun{" "}
              <strong className="text-kumi-text">1–{unlockedByLevel}</strong>{" "}
              darslar ochiq.
            </p>
          ) : (
            <p className="text-sm font-semibold text-kumi-muted mt-2">
              Avval {unlockedDay}-kun darsini yakunlang, keyin {lesson.day}-kun
              ochiladi.
            </p>
          )}
          <div className="mt-5">
            <KumiButton onClick={() => router.push("/lessons")}>
              Lessonlarga qaytish
            </KumiButton>
          </div>
        </KumiCard>
      </div>
    );
  }

  const speakWord = () => {
    if (
      !currentWord ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    )
      return;
    const utt = new SpeechSynthesisUtterance(currentWord.english);
    utt.lang = "en-US";
    utt.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utt);
  };

  const playListenRepeatDrill = () => {
    if (
      !kidsToolkit ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    )
      return;

    setDrillPlaying(true);
    window.speechSynthesis.cancel();

    const words = kidsToolkit.listenRepeatWords.slice(0, 5);
    words.forEach((word, index) => {
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = "en-US";
        utterance.rate = 0.75;
        window.speechSynthesis.speak(utterance);
        if (index === words.length - 1) {
          setTimeout(() => setDrillPlaying(false), 600);
        }
      }, index * 1300);
    });
  };

  const pickStoryAnswer = (questionIndex: number, option: string) => {
    setStoryAnswers((prev) => ({ ...prev, [questionIndex]: option }));
  };

  const handleReadingNext = () => {
    if (!currentReadingQ || !readingSelected) return;
    const isCorrect = readingSelected === currentReadingQ.answer;
    const totalR = lesson.reading.questions.length;
    if (isCorrect) setReadingScore((p) => p + 1);
    if (readingIndex === totalR - 1) {
      setReadingDone(true);
      return;
    }
    setReadingIndex((p) => p + 1);
    setReadingSelected("");
  };

  const handleGrammarNext = () => {
    if (!currentGrammarQ || !grammarSelected) return;
    const isCorrect = grammarSelected === currentGrammarQ.answer;
    const totalG = lesson.grammar.exercises.length;
    if (isCorrect) setGrammarScore((p) => p + 1);
    if (grammarIndex === totalG - 1) {
      setGrammarDone(true);
      return;
    }
    setGrammarIndex((p) => p + 1);
    setGrammarSelected("");
  };

  const handlePracticeNext = () => {
    if (!currentQuestion || !selectedOption) return;
    const isCorrect = selectedOption === currentQuestion.answer;
    if (isCorrect) setScore((p) => p + 1);
    if (questionIndex === totalQuestions - 1) {
      const finalScore = isCorrect ? score + 1 : score;
      const overall = Math.round(
        ((readingScore + grammarScore + finalScore) / maxTotalScore) * 100,
      );
      setFinalPracticeScore(finalScore);
      setLessonOverallScore(overall);
      if (typeof window !== "undefined") {
        localStorage.setItem(
          `kumi-lesson-score-${userScope}-${lesson.id}`,
          String(overall),
        );
        if (overall >= 67) {
          // Save completion timestamp so the next lesson unlocks at 7 AM next day
          localStorage.setItem(
            `kumi-lesson-completed-at-${userScope}-${lesson.id}`,
            String(Date.now()),
          );
          // Track daily lesson completion for subscription limits
          recordLessonCompleted(userScope, lesson.id);
        }
      }
      setStage("result");
      return;
    }
    setQuestionIndex((p) => p + 1);
    setSelectedOption("");
  };

  const resetAll = () => {
    setStage("learn");
    setWordIndex(0);
    setShowMeaning(false);
    setReadingIndex(0);
    setReadingSelected("");
    setReadingScore(0);
    setReadingDone(false);
    setGrammarIndex(0);
    setGrammarSelected("");
    setGrammarScore(0);
    setGrammarDone(false);
    setQuestionIndex(0);
    setSelectedOption("");
    setScore(0);
    setFinalPracticeScore(null);
    setLessonOverallScore(null);
    setStoryAnswers({});
    setAutoRedirectingQuiz(false);
    setDrillPlaying(false);
  };

  const STAGES: { key: Stage; label: string }[] = [
    { key: "learn", label: "📚 So'z" },
    { key: "reading", label: "📖 O'qish" },
    { key: "grammar", label: "🧠 Grammar" },
    { key: "practice", label: "🧩 Mashq" },
    { key: "result", label: "🏁 Yakun" },
  ];
  const stageVariant = (s: Stage) =>
    s === stage
      ? "yellow"
      : STAGES.findIndex((x) => x.key === s) <
          STAGES.findIndex((x) => x.key === stage)
        ? "green"
        : "gray";
  const stageProgressPct = Math.round(
    ((STAGES.findIndex((x) => x.key === stage) + 1) / STAGES.length) * 100,
  );

  return (
    <div className="space-y-5 animate-slide-up">
      {/* Header */}
      <KumiCard
        bordered
        className="flex items-start justify-between gap-3 flex-wrap bg-gradient-to-r from-kumi-blue/10 via-kumi-yellow/10 to-kumi-green/10"
      >
        <div>
          <h1 className="text-3xl font-black text-kumi-text">
            {lesson.emoji} {lesson.title}
          </h1>
          <p className="text-kumi-muted font-semibold mt-1">{lesson.goal}</p>
          <div className="mt-2">
            <KumiBadge
              label={`${stageProgressPct}% completed`}
              variant="green"
              size="sm"
              icon={<Sparkles className="w-3.5 h-3.5" />}
            />
          </div>
        </div>
        <KumiBadge
          label={`Kun ${lesson.day}`}
          variant="blue"
          icon={<BookOpen className="w-3.5 h-3.5" />}
        />
      </KumiCard>

      {/* Stage progress */}
      <KumiCard bordered className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <p className="text-sm font-extrabold text-kumi-text inline-flex items-center gap-1">
            <Layers3 className="w-4 h-4 text-kumi-blue-dark" />
            Lesson Steps
          </p>
          <p className="text-xs font-bold text-kumi-muted">
            {stageProgressPct}% progress
          </p>
        </div>
        <div className="rounded-full bg-black/8 h-2.5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-kumi-blue to-kumi-green transition-all duration-500"
            style={{ width: `${stageProgressPct}%` }}
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {STAGES.map((s, idx) => (
            <div key={s.key} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="w-3.5 h-3.5 text-kumi-muted" />
              )}
              <KumiBadge
                variant={stageVariant(s.key)}
                size="sm"
                label={s.label}
              />
            </div>
          ))}
        </div>
      </KumiCard>

      {/* ── STAGE 1: Learn Words ─────────────────────────────────────────────── */}
      {stage === "learn" && (
        <KumiCard bordered>
          <KumiCardTitle>1-qadam: So'z o'rganamiz 📚</KumiCardTitle>
          <p className="text-xs font-bold text-kumi-muted mt-1">
            Tap the card to flip · Uzbek + Russian translation included
          </p>
          <div className="mt-4 rounded-3xl border-2 border-black/10 bg-white p-3 sm:p-6 text-center">
            <p className="text-xs font-bold text-kumi-muted">
              So'z {wordIndex + 1} / {totalWords}
            </p>

            <div className="mt-3 [perspective:1200px]">
              <button
                type="button"
                onClick={() => setShowMeaning((p) => !p)}
                className="relative w-full h-[300px] sm:h-[340px] rounded-3xl transition-transform duration-500 [transform-style:preserve-3d]"
                style={{
                  transform: showMeaning ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                <div className="absolute inset-0 rounded-3xl border border-kumi-blue/20 bg-gradient-to-b from-kumi-blue/10 via-white to-kumi-green/10 p-3 sm:p-4 [backface-visibility:hidden]">
                  <img
                    src={currentWordImage}
                    alt={currentWordSeed}
                    onError={() =>
                      setWordImageAttempt((prev) =>
                        Math.min(
                          prev + 1,
                          currentWordImageCandidates.length - 1,
                        ),
                      )
                    }
                    className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-black/10"
                  />
                  <p className="text-xs font-bold text-kumi-muted mt-3 uppercase tracking-wide">
                    English Word
                  </p>
                  <p className="text-2xl sm:text-4xl font-black text-kumi-text mt-1 break-words">
                    {currentWord?.english}
                  </p>
                  <p className="text-xs font-semibold text-kumi-muted mt-2">
                    Tap to flip and see translations
                  </p>
                </div>

                <div className="absolute inset-0 rounded-3xl border border-kumi-purple/25 bg-gradient-to-b from-kumi-purple/10 via-white to-kumi-yellow/10 p-4 flex flex-col items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <p className="text-xs font-bold text-kumi-muted uppercase tracking-wide">
                    Translation
                  </p>
                  <div className="mt-4 space-y-3 w-full max-w-xs">
                    <div className="rounded-2xl border border-kumi-green/25 bg-kumi-green/10 px-3 py-2">
                      <p className="text-[11px] font-extrabold text-kumi-green-dark uppercase">
                        Uzbek
                      </p>
                      <p className="text-lg font-black text-kumi-text mt-0.5 break-words">
                        🇺🇿 {currentWord?.uzbek}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-kumi-blue/25 bg-kumi-blue/10 px-3 py-2">
                      <p className="text-[11px] font-extrabold text-kumi-blue-dark uppercase">
                        Russian
                      </p>
                      <p className="text-lg font-black text-kumi-text mt-0.5 break-words">
                        🇷🇺 {currentWordRu}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:flex gap-2 justify-center mt-4">
              <KumiButton
                variant="secondary"
                size="sm"
                onClick={speakWord}
                icon={<Volume2 className="w-4 h-4" />}
                className="w-full"
              >
                Tingla
              </KumiButton>
              <KumiButton
                variant="outline"
                onClick={() => setShowMeaning((p) => !p)}
                className="w-full"
              >
                {showMeaning ? "Front side" : "Flip card"}
              </KumiButton>
              <KumiButton
                variant="ghost"
                onClick={() => {
                  setWordIndex((p) => p - 1);
                  setShowMeaning(false);
                }}
                disabled={wordIndex === 0}
                className="w-full"
              >
                Oldingi
              </KumiButton>
              <KumiButton
                variant="ghost"
                onClick={() => {
                  setWordIndex((p) => p + 1);
                  setShowMeaning(false);
                }}
                disabled={wordIndex === totalWords - 1}
                className="w-full"
              >
                Keyingi
              </KumiButton>
            </div>
          </div>
          {/* All words mini table */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {lesson.words.map((w, i) => (
              <button
                key={w.english}
                onClick={() => {
                  setWordIndex(i);
                  setShowMeaning(true);
                }}
                className={`rounded-xl border px-2.5 py-1.5 text-left transition-colors ${i === wordIndex ? "border-kumi-blue bg-kumi-blue/10" : "border-black/8 bg-black/3 hover:bg-black/6"}`}
              >
                <p className="text-sm font-extrabold text-kumi-text">
                  {w.english}
                </p>
                <p className="text-xs font-semibold text-kumi-muted">
                  {w.uzbek}
                </p>
              </button>
            ))}
          </div>

          {kidsToolkit && (
            <div className="mt-4 rounded-2xl border border-kumi-green/30 bg-kumi-green/10 p-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <p className="text-xs font-extrabold text-kumi-green-dark uppercase tracking-wide inline-flex items-center gap-1">
                  <Headphones className="w-3.5 h-3.5" /> Tingla va qaytar
                </p>
                <KumiButton
                  size="sm"
                  variant="outline"
                  onClick={playListenRepeatDrill}
                  disabled={drillPlaying}
                  icon={<Volume2 className="w-4 h-4" />}
                >
                  {drillPlaying ? "Ijro etilmoqda..." : "Start"}
                </KumiButton>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {kidsToolkit.listenRepeatWords.map((word) => (
                  <KumiBadge
                    key={word}
                    variant="green"
                    size="sm"
                    label={word}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mt-5">
            <KumiButton
              variant="secondary"
              onClick={() => {
                setStage("reading");
              }}
              iconRight={<ArrowRight className="w-5 h-5" />}
            >
              O'qishga o'tish
            </KumiButton>
          </div>
        </KumiCard>
      )}

      {/* ── STAGE 2: Reading ──────────────────────────────────────────────────── */}
      {stage === "reading" && (
        <KumiCard bordered variant="green">
          <KumiCardTitle>2-qadam: O'qish 📖</KumiCardTitle>
          <p className="text-sm font-semibold text-kumi-muted mt-1">
            Matnni o'qi va javobni tanla.
          </p>

          {/* Passage */}
          <div className="mt-4 rounded-2xl bg-white border-2 border-kumi-green/30 px-4 py-4">
            <p className="text-sm font-extrabold text-kumi-muted uppercase mb-2">
              Matn:
            </p>
            <p className="text-base font-semibold text-kumi-text leading-relaxed">
              {lesson.reading.passage}
            </p>
          </div>

          {!readingDone ? (
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-sm font-bold text-kumi-muted">
                <span>
                  Savol {readingIndex + 1} / {lesson.reading.questions.length}
                </span>
                <span>Correct: {readingScore}</span>
              </div>
              <div className="rounded-2xl bg-white border-2 border-black/10 px-4 py-4">
                <p className="text-lg font-black text-kumi-text">
                  {currentReadingQ?.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                  {currentReadingQ?.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setReadingSelected(opt)}
                      className={`rounded-2xl border-2 px-3 py-2.5 text-left font-bold text-sm transition-all ${readingSelected === opt ? "border-kumi-green bg-kumi-green/20" : "border-black/10 bg-white hover:border-kumi-green/40"}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <KumiButton variant="outline" onClick={() => setStage("learn")}>
                  Wordsga qaytish
                </KumiButton>
                <KumiButton
                  variant="secondary"
                  disabled={!readingSelected}
                  onClick={handleReadingNext}
                  iconRight={
                    readingIndex === lesson.reading.questions.length - 1 ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )
                  }
                >
                  {readingIndex === lesson.reading.questions.length - 1
                    ? "Yakunlash"
                    : "Keyingi"}
                </KumiButton>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-white border-2 border-kumi-green px-4 py-4 text-center">
                <p className="text-3xl mb-1">📖</p>
                <p className="text-2xl font-black text-kumi-text">
                  {readingScore} / {lesson.reading.questions.length}
                </p>
                <p className="text-sm font-semibold text-kumi-muted mt-1">
                  Reading tugatildi!
                </p>
              </div>

              {kidsToolkit && (
                <div className="rounded-2xl bg-white border-2 border-kumi-green/35 px-4 py-4 space-y-2">
                  <p className="text-sm font-extrabold text-kumi-green-dark">
                    Mini Story 🎬
                  </p>
                  <p className="text-sm font-semibold text-kumi-muted line-clamp-2">
                    {kidsToolkit.story.lines[0]} {kidsToolkit.story.lines[1]}
                  </p>
                  <div className="space-y-2">
                    {kidsToolkit.story.questions
                      .slice(0, 1)
                      .map((question, qIdx) => (
                        <div
                          key={question.prompt}
                          className="rounded-xl border border-black/8 px-3 py-2"
                        >
                          <p className="text-xs font-extrabold text-kumi-text">
                            {question.prompt}
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {question.options.map((option) => {
                              const selected = storyAnswers[qIdx] === option;
                              return (
                                <button
                                  key={option}
                                  onClick={() => pickStoryAnswer(qIdx, option)}
                                  className={`rounded-full px-2.5 py-1 text-xs font-bold border ${selected ? "bg-kumi-blue/15 border-kumi-blue/40 text-kumi-blue-dark" : "bg-white border-black/10 text-kumi-muted"}`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                  </div>
                  <p className="text-xs font-bold text-kumi-green-dark">
                    Story score: {storyCorrectCount}/
                    {kidsToolkit.story.questions.length}
                  </p>
                </div>
              )}

              <KumiButton
                variant="primary"
                onClick={() => {
                  setStage("grammar");
                }}
                iconRight={<ArrowRight className="w-5 h-5" />}
              >
                Grammar ga o'tish
              </KumiButton>
            </div>
          )}
        </KumiCard>
      )}

      {/* ── STAGE 3: Grammar ──────────────────────────────────────────────────── */}
      {stage === "grammar" && (
        <KumiCard bordered variant="blue">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-kumi-blue-dark" />
            <KumiCardTitle>3-qadam: Grammatika 📘</KumiCardTitle>
          </div>

          {/* Grammar rule explanation */}
          <div className="mt-4 rounded-2xl bg-white border-2 border-kumi-blue/30 px-4 py-4 space-y-3">
            <p className="text-xs font-extrabold text-kumi-blue-dark uppercase tracking-wide">
              Qoida
            </p>
            <p className="font-extrabold text-kumi-text">
              {lesson.grammar.title}
            </p>
            <p className="text-sm font-semibold text-kumi-muted">
              {lesson.grammar.rule}
            </p>
            <div>
              <p className="text-xs font-extrabold text-kumi-muted mb-1.5">
                Misollar
              </p>
              <div className="space-y-1.5">
                {lesson.grammar.examples.map((ex) => (
                  <div
                    key={ex}
                    className="rounded-xl bg-kumi-blue/8 px-3 py-1.5"
                  >
                    <p className="text-sm font-bold text-kumi-blue-dark italic">
                      "{ex}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Grammar exercises */}
          {!grammarDone ? (
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-sm font-bold text-kumi-muted">
                <span>
                  Mashq {grammarIndex + 1} / {lesson.grammar.exercises.length}
                </span>
                <span>Correct: {grammarScore}</span>
              </div>
              <div className="rounded-2xl bg-white border-2 border-black/10 px-4 py-4">
                <p className="text-lg font-black text-kumi-text">
                  {currentGrammarQ?.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                  {currentGrammarQ?.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setGrammarSelected(opt)}
                      className={`rounded-2xl border-2 px-3 py-2.5 text-left font-bold text-sm transition-all ${grammarSelected === opt ? "border-kumi-blue bg-kumi-blue/20" : "border-black/10 bg-white hover:border-kumi-blue/40"}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <KumiButton
                  variant="outline"
                  onClick={() => setStage("reading")}
                >
                  Reading ga qaytish
                </KumiButton>
                <KumiButton
                  variant="secondary"
                  disabled={!grammarSelected}
                  onClick={handleGrammarNext}
                  iconRight={
                    grammarIndex === lesson.grammar.exercises.length - 1 ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )
                  }
                >
                  {grammarIndex === lesson.grammar.exercises.length - 1
                    ? "Yakunlash"
                    : "Keyingi"}
                </KumiButton>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-white border-2 border-kumi-blue px-4 py-4 text-center">
                <p className="text-3xl mb-1">📘</p>
                <p className="text-2xl font-black text-kumi-text">
                  {grammarScore} / {lesson.grammar.exercises.length}
                </p>
                <p className="text-sm font-semibold text-kumi-muted mt-1">
                  Grammar tugatildi!
                </p>
              </div>
              <KumiButton
                variant="primary"
                onClick={() => {
                  setStage("practice");
                }}
                iconRight={<ArrowRight className="w-5 h-5" />}
              >
                Mashqqa o'tish
              </KumiButton>
            </div>
          )}
        </KumiCard>
      )}

      {/* ── STAGE 4: Practice ───────────────────────────────────────────────── */}
      {stage === "practice" && (
        <KumiCard bordered variant="yellow">
          <KumiCardTitle>4-qadam: Mashq 🧩</KumiCardTitle>
          <p className="text-sm font-semibold text-kumi-muted mt-1">
            Correct javobni tanlang.
          </p>
          {kidsToolkit && (
            <p className="text-xs font-bold text-kumi-green-dark mt-1">
              {
                kidsToolkit.encouragement[
                  score % kidsToolkit.encouragement.length
                ]
              }
            </p>
          )}
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between gap-2 text-sm font-bold text-kumi-muted">
              <span>
                Savol {questionIndex + 1} / {totalQuestions}
              </span>
              <span>Correct: {score}</span>
            </div>
            <div className="rounded-2xl bg-white border-2 border-black/10 px-4 py-4">
              <p className="text-xl font-black text-kumi-text">
                {currentQuestion?.prompt}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                {currentQuestion?.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedOption(option)}
                    className={`rounded-2xl border-2 px-4 py-3 text-left font-bold transition-all ${selectedOption === option ? "border-kumi-blue bg-kumi-blue/20" : "border-black/10 bg-white hover:border-kumi-yellow"}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <KumiButton variant="outline" onClick={() => setStage("grammar")}>
                Grammar ga qaytish
              </KumiButton>
              <KumiButton
                variant="secondary"
                disabled={!selectedOption}
                onClick={handlePracticeNext}
                iconRight={
                  questionIndex === totalQuestions - 1 ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <ArrowRight className="w-5 h-5" />
                  )
                }
              >
                {questionIndex === totalQuestions - 1 ? "Yakunlash" : "Keyingi"}
              </KumiButton>
            </div>
          </div>
        </KumiCard>
      )}

      {/* ── STAGE 5: Result ─────────────────────────────────────────────────── */}
      {stage === "result" &&
        (() => {
          const passed = passedLesson;
          const lessonIndex = LESSONS.findIndex((l) => l.id === lesson.id);
          const nextLesson = lessonIndex >= 0 ? LESSONS[lessonIndex + 1] : null;
          const totalPractice = readingScore + grammarScore + practiceForResult;
          return (
            <KumiCard bordered variant={passed ? "green" : "coral"}>
              <KumiCardTitle>
                {passed ? "5-qadam: Zo'r! 🌟" : "5-qadam: Natija 📊"}
              </KumiCardTitle>
              <div className="mt-4 space-y-4">
                {/* Score summary */}
                <div
                  className={`rounded-2xl bg-white border-2 ${passed ? "border-kumi-green" : "border-kumi-coral"} px-4 py-4`}
                >
                  <p className="text-4xl text-center mb-2">
                    {passed ? "🎉" : "💪"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-xl font-black text-kumi-blue">
                        {readingScore}/{lesson.reading.questions.length}
                      </p>
                      <p className="text-xs font-bold text-kumi-muted">
                        Reading
                      </p>
                    </div>
                    <div>
                      <p className="text-xl font-black text-kumi-blue">
                        {grammarScore}/{lesson.grammar.exercises.length}
                      </p>
                      <p className="text-xs font-bold text-kumi-muted">
                        Grammar
                      </p>
                    </div>
                    <div>
                      <p className="text-xl font-black text-kumi-blue">
                        {practiceForResult}/{totalQuestions}
                      </p>
                      <p className="text-xs font-bold text-kumi-muted">Mashq</p>
                    </div>
                  </div>
                  <div className="mt-3 text-center">
                    <p className="text-3xl font-black text-kumi-text">
                      {overallPct}%
                    </p>
                    <p className="text-sm font-semibold text-kumi-muted">
                      Umumiy natija
                    </p>
                  </div>
                </div>

                {!passed && nextLesson && (
                  <div className="rounded-2xl border-2 border-kumi-coral/40 bg-kumi-coral/10 px-4 py-3 flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-kumi-coral-dark shrink-0 mt-0.5" />
                    <div>
                      <p className="font-extrabold text-kumi-text text-sm">
                        Keyingi lesson yopildi.
                      </p>
                      <p className="text-xs font-semibold text-kumi-muted mt-0.5">
                        Extra Lesson Zone'dan o'ting — keyin{" "}
                        <strong>{nextLesson.title}</strong> ochiladi.
                      </p>
                    </div>
                  </div>
                )}

                {kidsToolkit && (
                  <div className="rounded-2xl border border-kumi-blue/30 bg-kumi-blue/8 px-4 py-3">
                    <p className="text-sm font-extrabold text-kumi-blue-dark">
                      {kidsToolkit.badge.name} 🏅
                    </p>
                    <p className="text-xs font-semibold text-kumi-muted mt-1">
                      {passed
                        ? kidsToolkit.encouragement[0]
                        : kidsToolkit.encouragement[
                            (readingScore + grammarScore + practiceForResult) %
                              kidsToolkit.encouragement.length
                          ]}
                    </p>
                  </div>
                )}

                <div className="flex gap-3 flex-wrap">
                  <KumiButton
                    variant="outline"
                    onClick={resetAll}
                    icon={<RotateCcw className="w-4 h-4" />}
                  >
                    Boshidan
                  </KumiButton>
                  {!passed && nextLesson ? (
                    <Link href={`/lessons/extra?lesson=${nextLesson.id}`}>
                      <KumiButton
                        variant="secondary"
                        icon={<Bot className="w-4 h-4" />}
                      >
                        Extra Lesson Zone 🤖
                      </KumiButton>
                    </Link>
                  ) : matchedTestId ? (
                    autoRedirectingQuiz ? (
                      <KumiButton
                        variant="secondary"
                        icon={<CheckCircle2 className="w-4 h-4" />}
                        disabled
                      >
                        Testga o'tilmoqda... ✅
                      </KumiButton>
                    ) : (
                      <Link href={`/tests/${matchedTestId}`}>
                        <KumiButton
                          variant="secondary"
                          icon={<CheckCircle2 className="w-4 h-4" />}
                        >
                          Test boshlash ✅
                        </KumiButton>
                      </Link>
                    )
                  ) : (
                    <Link href="/lessons">
                      <KumiButton variant="secondary">
                        Lessonlarga qaytish
                      </KumiButton>
                    </Link>
                  )}
                </div>
              </div>
            </KumiCard>
          );
        })()}

      {/* Related lessons */}
      {relatedLessons.length > 0 && (
        <KumiCard bordered>
          <KumiCardTitle>Shu yo'nalishdagi lessonlar</KumiCardTitle>
          <div className="mt-3 flex gap-2 flex-wrap">
            {relatedLessons.map((item) => (
              <Link key={item.id} href={`/lessons/${item.id}`}>
                <KumiBadge
                  variant="purple"
                  label={`${item.emoji} ${item.title}`}
                />
              </Link>
            ))}
          </div>
        </KumiCard>
      )}

      {/* AI Tutor floating button */}
      <AiTutorButton lessonId={lesson.id} lessonTitle={lesson.title} />
    </div>
  );
}
