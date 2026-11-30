"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  BookOpen,
  Target,
  Sparkles,
  ListChecks,
  Trophy,
} from "lucide-react";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiCard } from "@/frontend/components/ui/KumiCard";
import { MultipleChoice, AnswerState } from "@/frontend/components/tests/MultipleChoice";
import { PictureMatching } from "@/frontend/components/tests/PictureMatching";
import { TestProgressBar } from "@/frontend/components/tests/TestProgressBar";
import { DifficultyBadge, KumiBadge } from "@/frontend/components/ui/KumiBadge";
import { useAuth } from "@/frontend/components/providers/AuthProvider";

interface Question {
  _id: string;
  type: "multiple_choice" | "picture_matching";
  question: string;
  imageUrl?: string;
  options: string[];
  points: number;
}

interface Test {
  _id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  timeLimit: number;
  questions: Question[];
}

interface AnswerRecord {
  questionId: string;
  selected: string;
  correct: boolean;
  answer: string;
}

type Phase = "loading" | "intro" | "running" | "result";

export default function TestRunnerPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { refresh } = useAuth();

  const [test, setTest] = useState<Test | null>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<string>("");
  const [state, setState] = useState<AnswerState>("unanswered");
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [answers_map, setAnswersMap] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{
    score: number;
    xpEarned: number;
    newLevel: number;
  } | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTime = useRef<number>(0);
  const answersRef = useRef<AnswerRecord[]>([]);
  const submittedRef = useRef<boolean>(false);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  // ── Load test ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const loadTest = async () => {
      try {
        const response = await fetch(`/api/tests/${params.id}`);
        if (!response.ok) {
          router.push("/tests");
          return;
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("application/json")) {
          router.push("/tests");
          return;
        }

        const json = await response.json();
        if (json.success) {
          setTest(json.data.test);
          setTimeLeft(json.data.test.timeLimit);
          setPhase("intro");
        } else {
          router.push("/tests");
        }
      } catch {
        router.push("/tests");
      }
    };

    loadTest();
  }, [params.id, router]);

  // ── Timer ──────────────────────────────────────────────────────────────────
  const submitTest = useCallback(
    async (finalAnswers: AnswerRecord[], elapsed: number) => {
      if (!test || submittedRef.current) return;
      submittedRef.current = true;
      setSubmitError(null);
      if (timerRef.current) clearInterval(timerRef.current);

      try {
        // Score is validated server-side; client sends selected answers
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            testId: test._id,
            score:
              test.questions.length > 0
                ? Math.round(
                    (finalAnswers.filter((a) => a.correct).length /
                      test.questions.length) *
                      100,
                  )
                : 0,
            timeSpent: elapsed,
            answers: finalAnswers,
          }),
        });

        const json = await res.json();
        if (res.ok && json.success) {
          setElapsedSeconds(elapsed);
          setResult({
            score: json.data.progress.score,
            xpEarned: json.data.xpEarned,
            newLevel: json.data.newLevel,
          });
          setPhase("result");
          if (json.data.progress.score >= 70) {
            document.body.classList.add("celebrate");
            setTimeout(() => document.body.classList.remove("celebrate"), 2000);
          }
          await refresh();
        } else {
          submittedRef.current = false;
          setSubmitError(json.message || "Failed to submit test results");
        }
      } catch {
        submittedRef.current = false;
        setSubmitError("Network error while submitting test results");
      }
    },
    [test, refresh],
  );

  const startTimer = useCallback(() => {
    submittedRef.current = false;
    startTime.current = Date.now();
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => {
    if (phase === "running" && timeLeft === 0 && startTime.current > 0) {
      submitTest(
        answersRef.current,
        Math.round((Date.now() - startTime.current) / 1000),
      );
    }
  }, [phase, timeLeft, submitTest]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  if (phase === "loading" || !test) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-kumi-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (phase === "intro") {
    return (
      <div className="max-w-xl mx-auto animate-slide-up space-y-6">
        <KumiCard
          padding="lg"
          bordered
          className="text-center space-y-4 bg-gradient-to-br from-kumi-blue/10 via-white to-kumi-yellow/10"
        >
          <div className="text-6xl mb-4">📝</div>
          <h1 className="text-3xl font-black text-kumi-text mb-2">
            {test.title}
          </h1>
          <div className="flex items-center justify-center gap-2 mb-1 flex-wrap">
            <DifficultyBadge difficulty={test.difficulty} />
            <KumiBadge label={test.category} variant="blue" />
            <span className="text-sm font-bold text-kumi-muted">
              {test.questions.length} questions
            </span>
            <span className="text-sm font-bold text-kumi-muted">
              {Math.floor(test.timeLimit / 60)} min
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-left">
            <div className="rounded-2xl border border-kumi-blue/30 bg-kumi-blue/8 px-3 py-2">
              <p className="text-xs font-extrabold text-kumi-blue-dark">
                Category
              </p>
              <p className="text-sm font-black text-kumi-text truncate">
                {test.category}
              </p>
            </div>
            <div className="rounded-2xl border border-kumi-yellow/40 bg-kumi-yellow/15 px-3 py-2">
              <p className="text-xs font-extrabold text-kumi-yellow-dark">
                Questions
              </p>
              <p className="text-sm font-black text-kumi-text">
                {test.questions.length}
              </p>
            </div>
            <div className="rounded-2xl border border-kumi-green/40 bg-kumi-green/15 px-3 py-2">
              <p className="text-xs font-extrabold text-kumi-green-dark">
                Time
              </p>
              <p className="text-sm font-black text-kumi-text">
                {Math.floor(test.timeLimit / 60)} min
              </p>
            </div>
          </div>

          <p className="text-sm font-semibold text-kumi-muted">
            70% yoki undan yuqori natija bilan testdan o‘tsangiz XP olasiz va
            level oshadi.
          </p>

          <KumiButton
            size="xl"
            fullWidth
            onClick={() => {
              setPhase("running");
              startTimer();
            }}
          >
            Start Test! 🚀
          </KumiButton>
        </KumiCard>
      </div>
    );
  }

  if (phase === "result" && result) {
    const passed = result.score >= 70;
    const estimatedCorrect = Math.round(
      (result.score / 100) * test.questions.length,
    );
    return (
      <div className="max-w-xl mx-auto animate-bounce-in space-y-6 text-center">
        <KumiCard
          padding="lg"
          bordered
          className="space-y-4 bg-gradient-to-br from-white via-kumi-yellow/10 to-kumi-blue/10"
        >
          <div className="text-7xl mb-4">{passed ? "🏆" : "😅"}</div>
          <h2 className="text-3xl font-black text-kumi-text mb-1">
            {passed ? "Awesome job!" : "Keep practicing!"}
          </h2>
          <p className="text-kumi-muted font-semibold mb-6">
            {passed
              ? "You nailed it! Here's your reward:"
              : "Almost there — try again?"}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            <div className="bg-kumi-yellow/20 rounded-3xl p-4">
              <p className="text-3xl font-black text-kumi-text">
                {result.score}%
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">Score</p>
            </div>
            <div className="bg-kumi-green/20 rounded-3xl p-4">
              <p className="text-3xl font-black text-kumi-text">
                +{result.xpEarned}
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">
                XP Earned
              </p>
            </div>
            <div className="bg-kumi-blue/20 rounded-3xl p-4">
              <p className="text-3xl font-black text-kumi-text">
                Lv{result.newLevel}
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">Level</p>
            </div>
            <div className="bg-kumi-coral/20 rounded-3xl p-4">
              <p className="text-3xl font-black text-kumi-text">
                {Math.floor(elapsedSeconds / 60)}:
                {String(elapsedSeconds % 60).padStart(2, "0")}
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">
                Time Spent
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-black/8 bg-black/3 px-4 py-3 text-left">
            <p className="text-sm font-extrabold text-kumi-text">Summary</p>
            <p className="text-xs font-semibold text-kumi-muted mt-1">
              {passed
                ? "Zo‘r! Shu tempda davom eting va keyingi testga o‘ting."
                : "Natijani yaxshilash uchun shu kategoriyadagi yana bir testni ishlang."}
            </p>
            <p className="text-xs font-bold text-kumi-text mt-2 inline-flex items-center gap-1">
              <ListChecks className="w-3.5 h-3.5" />
              Taxminiy to'g'ri javob: {estimatedCorrect} /{" "}
              {test.questions.length}
            </p>
          </div>

          <div className="flex gap-3">
            <KumiButton
              variant="outline"
              fullWidth
              onClick={() => router.push("/tests")}
            >
              More Tests
            </KumiButton>
            <KumiButton fullWidth onClick={() => router.push("/dashboard")}>
              Dashboard
            </KumiButton>
          </div>
        </KumiCard>
      </div>
    );
  }

  if (phase === "result" && !result) {
    return (
      <div className="max-w-xl mx-auto text-center space-y-4">
        <KumiCard padding="lg" bordered>
          <p className="text-lg font-bold text-red-600">
            {submitError || "Natijani saqlashda xatolik yuz berdi."}
          </p>
          <div className="mt-4 flex gap-3 justify-center">
            <KumiButton variant="outline" onClick={() => router.push("/tests")}>
              Back to Tests
            </KumiButton>
          </div>
        </KumiCard>
      </div>
    );
  }

  // ── Running phase ──────────────────────────────────────────────────────────
  if (phase !== "running") return null;

  const currentQ = test.questions[qIndex];
  const isLast = qIndex === test.questions.length - 1;

  const handleSelect = (option: string) => {
    if (state !== "unanswered") return;
    setSelected(option);
  };

  const handleConfirm = () => {
    if (!selected || state !== "unanswered") return;
    // Mark as correct/wrong — note: student view has no answers,
    // so we optimistically mark based on selection; server re-validates on submit.
    const correct = false; // server-side validated on submit
    setState("unanswered"); // reset visual state (no server answer available in student view)

    const record: AnswerRecord = {
      questionId: currentQ._id,
      selected,
      correct,
      answer: selected,
    };
    const nextAnswers = [...answers, record];
    setAnswers(nextAnswers);

    if (isLast) {
      const elapsed = Math.round((Date.now() - startTime.current) / 1000);
      submitTest(nextAnswers, elapsed);
    } else {
      setQIndex((i) => i + 1);
      setSelected("");
      setState("unanswered");
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-slide-up">
      <KumiCard
        bordered
        className="flex items-center justify-between gap-3 flex-wrap bg-gradient-to-r from-kumi-blue/10 to-kumi-yellow/10 quiz-card-enter"
      >
        <div>
          <p className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
            Quiz in progress
          </p>
          <h2 className="text-lg font-black text-kumi-text mt-0.5">
            {test.title}
          </h2>
        </div>
        <KumiBadge
          label={`${Math.round(((qIndex + 1) / test.questions.length) * 100)}% complete`}
          variant="blue"
          icon={<Sparkles className="w-3.5 h-3.5" />}
        />
      </KumiCard>

      <TestProgressBar
        current={qIndex + 1}
        total={test.questions.length}
        timeLeft={timeLeft}
        timeLimit={test.timeLimit}
      />

      <KumiCard
        bordered
        className="flex items-center justify-between gap-3 flex-wrap quiz-card-enter"
      >
        <div className="flex items-center gap-2 flex-wrap">
          <KumiBadge label={test.category} variant="blue" />
          <DifficultyBadge difficulty={test.difficulty} />
          <span className="text-xs font-bold text-kumi-muted inline-flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            {qIndex + 1} / {test.questions.length}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-kumi-muted inline-flex items-center gap-1">
            <Target className="w-3.5 h-3.5" />
            {currentQ.points} pts
          </span>
          <span className="text-xs font-bold text-kumi-muted inline-flex items-center gap-1">
            <Clock3 className="w-3.5 h-3.5" />
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
          </span>
        </div>
      </KumiCard>

      <KumiCard bordered className="py-3 quiz-card-enter">
        <div className="flex items-center gap-1.5 flex-wrap">
          {test.questions.map((question, index) => {
            const isCurrent = index === qIndex;
            const isDone = answers.some((a) => a.questionId === question._id);
            return (
              <span
                key={question._id}
                className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center border-2 ${
                  isCurrent
                    ? "bg-kumi-blue text-white border-kumi-blue-dark"
                    : isDone
                      ? "bg-kumi-green/20 text-kumi-green-dark border-kumi-green"
                      : "bg-white text-kumi-muted border-black/10"
                }`}
              >
                {index + 1}
              </span>
            );
          })}
        </div>
      </KumiCard>

      <KumiCard
        padding="lg"
        bordered
        className="min-h-[400px] flex flex-col justify-between quiz-card-enter"
      >
        <div className="flex-1">
          {currentQ.type === "picture_matching" && currentQ.imageUrl ? (
            <PictureMatching
              question={currentQ.question}
              imageUrl={currentQ.imageUrl}
              options={currentQ.options}
              selected={selected}
              answerState={state}
              onSelect={handleSelect}
              disabled={state !== "unanswered"}
            />
          ) : (
            <MultipleChoice
              question={currentQ.question}
              options={currentQ.options}
              selected={selected}
              answerState={state}
              onSelect={handleSelect}
              disabled={state !== "unanswered"}
            />
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <div className="w-full flex items-center justify-between gap-3 flex-wrap">
            <p className="text-xs font-bold text-kumi-muted inline-flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5" />
              {selected
                ? "Great! Continue to the next step."
                : "Select one answer to continue"}
            </p>
            <KumiButton
              size="lg"
              disabled={!selected}
              icon={isLast ? <CheckCircle2 className="w-5 h-5" /> : undefined}
              iconRight={
                !isLast ? <ArrowRight className="w-5 h-5" /> : undefined
              }
              onClick={handleConfirm}
            >
              {isLast ? "Submit Test" : "Next Question"}
            </KumiButton>
          </div>
        </div>
      </KumiCard>
    </div>
  );
}
