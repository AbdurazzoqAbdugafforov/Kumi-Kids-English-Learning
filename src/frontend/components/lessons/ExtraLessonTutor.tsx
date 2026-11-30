"use client";

import { useState, useEffect, useRef } from "react";
import {
  Bot,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Volume2,
  Lightbulb,
  Star,
} from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";
import type { LessonContent } from "@/shared/curriculum/lessons";

// в”Ђв”Ђв”Ђ Types в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ
type TutorStage = "intro" | "word-review" | "quiz" | "result";
type AttemptState = "idle" | "wrong-once" | "revealed";

interface ChatMessage {
  from: "ai" | "student";
  text: string;
  emoji?: string;
}

interface Props {
  lesson: LessonContent;
  onPass: (lessonId: string) => void;
  onRetry: () => void;
}

// в”Ђв”Ђв”Ђ AI Messages в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ
const AI_INTRO_MESSAGES = [
  "Salom! Men Kumi AI o'qituvchisiman рџ¤– Seni qo'llab-quvvatlayman!",
  "Birga o'rganamiz вЂ” sekin-sekin, qadamma-qadam.",
  "Let's review each word carefully. If you are ready, let's start!",
];

const AI_CORRECT = [
  "Ajoyib! To'g'ri! вњ…",
  "Zo'r! Siz juda aqllisiz! рџЊџ",
  "Barakalla! Hammasi to'g'ri! рџ’Є",
  "To'g'ri javob! Davom eting! рџЋ‰",
  "Super! Siz o'zlashtirmoqdasiz! в­ђ",
];

const AI_HINT = [
  "Xato :( Lekin xavotir olma вЂ” yana bir bor urinib ko'r!",
  "Incorrect. Think a bit... Hint: ",
  "Not this time. Try again! Hint: ",
];

const AI_REVEAL = [
  "Bosh og'rima рџЉ To'g'ri javob: ",
  "That was a mistake. The answer is: ",
  "Yozib ol: to'g'ri javob вЂ” ",
];

const AI_RESULT_PASS = [
  "рџЋЉ Ajoyib! Siz extra lessonni muvaffaqiyatli yakunladingiz!",
  "в­ђ Zo'r natija! Endi asosiy lessonni davom ettirishingiz mumkin!",
];

const AI_RESULT_FAIL = [
  "рџЉ Xavotirma! Ko'proq mashq qilsak, albatta o'rganamiz. Qayta urinib ko'r!",
  "рџ’Є Deyarli yetaymiz! Birdan olmaydi вЂ” yana bir bor ko'rish kerak.",
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// в”Ђв”Ђв”Ђ Component в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ
export default function ExtraLessonTutor({ lesson, onPass, onRetry }: Props) {
  const [stage, setStage] = useState<TutorStage>("intro");
  const [chatLog, setChatLog] = useState<ChatMessage[]>([]);
  const [wordIndex, setWordIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [attempt, setAttempt] = useState<AttemptState>("idle");
  const [score, setScore] = useState(0);
  const [hintText, setHintText] = useState("");
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const totalWords = lesson.words.length;
  const totalQuestions = lesson.practice.length;
  const currentWord = lesson.words[wordIndex];
  const currentQuestion = lesson.practice[questionIndex];

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog]);

  // Start intro on mount
  useEffect(() => {
    const msgs: ChatMessage[] = AI_INTRO_MESSAGES.map((text) => ({
      from: "ai" as const,
      text,
    }));
    setChatLog(msgs);
  }, []);

  const addAIMessage = (text: string, emoji?: string) => {
    setChatLog((prev) => [...prev, { from: "ai", text, emoji }]);
  };

  const addStudentMessage = (text: string) => {
    setChatLog((prev) => [...prev, { from: "student", text }]);
  };

  const speakWord = (word: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const utt = new SpeechSynthesisUtterance(word);
    utt.lang = "en-US";
    utt.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utt);
  };

  // в”Ђв”Ђв”Ђ Stage transitions в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ
  const startWordReview = () => {
    setStage("word-review");
    setWordIndex(0);
    setShowMeaning(false);
    addAIMessage(
      `Keling, "${lesson.title}" darsidan ${totalWords} ta so'zni birga o'rganamiz рџ“–`,
    );
    addAIMessage(
      `So'z 1 / ${totalWords}: "${lesson.words[0].english}" вЂ” ma'nosi: "${lesson.words[0].uzbek}"`,
      lesson.emoji,
    );
  };

  const handleNextWord = () => {
    const next = wordIndex + 1;
    if (next >= totalWords) {
      addAIMessage(
        "Barcha so'zlarni ko'rdingiz! рџЋЇ Endi mini test boshlaymiz.",
      );
      setTimeout(() => startQuiz(), 800);
      return;
    }
    setWordIndex(next);
    setShowMeaning(false);
    addAIMessage(
      `So'z ${next + 1} / ${totalWords}: "${lesson.words[next].english}" вЂ” ma'nosi: "${lesson.words[next].uzbek}"`,
    );
  };

  const startQuiz = () => {
    setStage("quiz");
    setQuestionIndex(0);
    setSelectedOption("");
    setAttempt("idle");
    setHintText("");
    addAIMessage(
      `Quiz boshlandi! ${totalQuestions} ta savol. Har biriga avval o'zing o'ylab ko'r рџ§©`,
    );
  };

  const handleAnswer = () => {
    if (!selectedOption || !currentQuestion) return;

    const isCorrect = selectedOption === currentQuestion.answer;
    addStudentMessage(selectedOption);

    if (isCorrect) {
      const nextScore = score + 1;
      setScore(nextScore);
      addAIMessage(randomFrom(AI_CORRECT));
      setTimeout(() => goNextQuestion(nextScore), 900);
    } else {
      if (attempt === "idle") {
        // First wrong attempt -> hint
        const hint = currentQuestion.answer;
        const firstLetter = hint.charAt(0);
        const hintMsg = `${randomFrom(AI_HINT)}To'g'ri javob "${firstLetter}" harfi bilan boshlanadi.`;
        setHintText(firstLetter);
        setAttempt("wrong-once");
        setSelectedOption("");
        addAIMessage(hintMsg);
      } else {
        // Second wrong attempt -> reveal answer
        setAttempt("revealed");
        const revealMsg = `${randomFrom(AI_REVEAL)}"${currentQuestion.answer}"`;
        addAIMessage(revealMsg);
        setTimeout(() => goNextQuestion(score), 1500);
      }
    }
  };

  const goNextQuestion = (currentScore: number) => {
    const next = questionIndex + 1;
    setSelectedOption("");
    setAttempt("idle");
    setHintText("");
    if (next >= totalQuestions) {
      finishQuiz(currentScore);
      return;
    }
    setQuestionIndex(next);
    addAIMessage(
      `Savol ${next + 1} / ${totalQuestions}: "${lesson.practice[next].prompt}"`,
    );
  };

  const finishQuiz = (finalScore: number) => {
    setStage("result");
    const percentage = Math.round((finalScore / totalQuestions) * 100);
    const passed = percentage === 100; // must get ALL correct to unlock next lesson

    if (passed) {
      addAIMessage(randomFrom(AI_RESULT_PASS));
      addAIMessage(
        `Natijangiz: ${finalScore}/${totalQuestions} (${percentage}%) — 100%! Keyingi lesson ochildi! ✅`,
      );
      // Save pass to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem(`kumi-extra-passed-${lesson.id}`, "true");
      }
    } else {
      addAIMessage(randomFrom(AI_RESULT_FAIL));
      addAIMessage(
        `Natijangiz: ${finalScore}/${totalQuestions} (${percentage}%) — Keyingi lesson uchun 100% kerak. Qayta urinib ko'ring!`,
      );
    }
  };

  const passed =
    stage === "result" && Math.round((score / totalQuestions) * 100) === 100;

  // в”Ђв”Ђв”Ђ Render в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ
  return (
    <div className="space-y-5 animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-kumi-blue/20 flex items-center justify-center">
          <Bot className="w-7 h-7 text-kumi-blue-dark" />
        </div>
        <div>
          <p className="font-black text-kumi-text text-lg">
            Kumi AI O'qituvchi
          </p>
          <p className="text-sm font-semibold text-kumi-muted">
            {lesson.emoji} {lesson.title}
          </p>
        </div>
        <div className="ml-auto">
          <KumiBadge variant="coral" label="Extra Zone" />
        </div>
      </div>

      {/* Progress indicator */}
      <KumiCard bordered className="flex items-center gap-3 py-3">
        <KumiBadge
          variant={stage === "intro" ? "yellow" : "gray"}
          label="Kirish"
          size="sm"
        />
        <KumiBadge
          variant={stage === "word-review" ? "blue" : "gray"}
          label="So'zlar"
          size="sm"
        />
        <KumiBadge
          variant={stage === "quiz" ? "yellow" : "gray"}
          label="Quiz"
          size="sm"
        />
        <KumiBadge
          variant={stage === "result" ? "green" : "gray"}
          label="Natija"
          size="sm"
        />
        {stage === "quiz" && (
          <span className="ml-auto text-xs font-bold text-kumi-muted">
            {questionIndex + 1}/{totalQuestions}
          </span>
        )}
      </KumiCard>

      {/* Chat area */}
      <KumiCard bordered className="max-h-80 overflow-y-auto space-y-3">
        {chatLog.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-2 ${msg.from === "student" ? "justify-end" : "justify-start"}`}
          >
            {msg.from === "ai" && (
              <div className="w-8 h-8 rounded-full bg-kumi-blue/20 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4 text-kumi-blue-dark" />
              </div>
            )}
            <div
              className={`max-w-xs px-4 py-2.5 rounded-2xl text-sm font-semibold ${
                msg.from === "ai"
                  ? "bg-white border-2 border-black/10 text-kumi-text"
                  : "bg-kumi-blue text-white"
              }`}
            >
              {msg.emoji && <span className="mr-1">{msg.emoji}</span>}
              {msg.text}
            </div>
            {msg.from === "student" && (
              <div className="w-8 h-8 rounded-full bg-kumi-yellow/30 flex items-center justify-center shrink-0 mt-0.5">
                <Star className="w-4 h-4 text-kumi-yellow-dark" />
              </div>
            )}
          </div>
        ))}
        <div ref={chatEndRef} />
      </KumiCard>

      {/* в”Ђв”Ђв”Ђ Interaction panels в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ */}

      {/* INTRO stage */}
      {stage === "intro" && (
        <KumiCard bordered variant="blue" className="space-y-3">
          <KumiCardTitle>
            {lesson.emoji} {lesson.title}
          </KumiCardTitle>
          <p className="text-sm font-semibold text-kumi-muted">{lesson.goal}</p>
          <div className="flex gap-2">
            <KumiButton
              variant="secondary"
              onClick={startWordReview}
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Boshlash
            </KumiButton>
          </div>
        </KumiCard>
      )}

      {/* WORD REVIEW stage */}
      {stage === "word-review" && (
        <KumiCard bordered className="space-y-4">
          <div className="flex items-center justify-between">
            <KumiCardTitle>
              So'z {wordIndex + 1} / {totalWords}
            </KumiCardTitle>
            <KumiBadge variant="blue" size="sm" label={lesson.category} />
          </div>

          <div className="rounded-3xl border-2 border-black/10 bg-white p-6 text-center">
            <p className="text-5xl font-black text-kumi-text">
              {currentWord?.english}
            </p>
            <p className="text-lg font-bold text-kumi-muted mt-2">
              {showMeaning ? currentWord?.uzbek : "вќ“ Ma'nosi nima?"}
            </p>
            <div className="flex gap-2 justify-center mt-4 flex-wrap">
              <KumiButton
                variant="secondary"
                size="sm"
                onClick={() => speakWord(currentWord?.english ?? "")}
                icon={<Volume2 className="w-4 h-4" />}
              >
                Tingla
              </KumiButton>
              <KumiButton
                variant="outline"
                size="sm"
                onClick={() => setShowMeaning((p) => !p)}
                icon={<Lightbulb className="w-4 h-4" />}
              >
                {showMeaning ? "Yopish" : "Ma'nosini ko'r"}
              </KumiButton>
            </div>
          </div>

          <KumiButton
            variant="secondary"
            onClick={handleNextWord}
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            {wordIndex >= totalWords - 1 ? "Quizga o'tish" : "Keyingi so'z"}
          </KumiButton>
        </KumiCard>
      )}

      {/* QUIZ stage */}
      {stage === "quiz" && attempt !== "revealed" && (
        <KumiCard bordered variant="yellow" className="space-y-4">
          <div className="flex items-center justify-between">
            <KumiCardTitle>
              Savol {questionIndex + 1} / {totalQuestions}
            </KumiCardTitle>
            <span className="text-sm font-bold text-kumi-muted">
              вњ… {score}
            </span>
          </div>

          <div className="rounded-2xl bg-white border-2 border-black/10 px-4 py-4">
            <p className="text-xl font-black text-kumi-text">
              {currentQuestion?.prompt}
            </p>
            {attempt === "wrong-once" && hintText && (
              <p className="text-sm font-bold text-kumi-coral mt-1">
                рџ’Ў Hint: javob "{hintText}..." bilan boshlanadi
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
              {currentQuestion?.options.map((option) => (
                <button
                  key={option}
                  onClick={() => setSelectedOption(option)}
                  className={`rounded-2xl border-2 px-4 py-3 text-left font-bold transition-all ${
                    selectedOption === option
                      ? "border-kumi-blue bg-kumi-blue/20"
                      : "border-black/10 bg-white hover:border-kumi-yellow"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <KumiButton
            variant="secondary"
            disabled={!selectedOption}
            onClick={handleAnswer}
            iconRight={<ArrowRight className="w-5 h-5" />}
          >
            Javob berish
          </KumiButton>
        </KumiCard>
      )}

      {/* RESULT stage */}
      {stage === "result" && (
        <KumiCard bordered variant={passed ? "green" : "coral"}>
          <div className="text-center space-y-3">
            <p className="text-5xl">{passed ? "рџЋЉ" : "рџ’Є"}</p>
            <KumiCardTitle>
              {passed
                ? "Extra Lesson O\u2019tdi! 100% вњ…"
                : "Yana bir bor urinib ko\u2019r"}
            </KumiCardTitle>
            <p className="text-lg font-black text-kumi-text">
              {score} / {totalQuestions} to\u02bbg\u02bbri
            </p>
            <p className="text-sm font-semibold text-kumi-muted">
              {Math.round((score / totalQuestions) * 100)}% natija вЂў{" "}
              {passed
                ? "100% вњ… вЂ” keyingi lesson ochiq! рџ”“"
                : "Keyingi lesson uchun 100% kerak"}
            </p>
          </div>

          <div className="mt-5 flex gap-3 flex-wrap justify-center">
            {passed ? (
              <KumiButton
                variant="secondary"
                onClick={() => onPass(lesson.id)}
                iconRight={<CheckCircle2 className="w-5 h-5" />}
              >
                Asosiy lessonlarga qaytish
              </KumiButton>
            ) : (
              <KumiButton
                variant="outline"
                onClick={onRetry}
                icon={<RotateCcw className="w-4 h-4" />}
              >
                Qayta urinish
              </KumiButton>
            )}
          </div>
        </KumiCard>
      )}
    </div>
  );
}

