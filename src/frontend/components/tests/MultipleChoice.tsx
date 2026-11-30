"use client";

import { cn } from "@/shared/utils/utils";
import { CheckCircle2, XCircle } from "lucide-react";

export type AnswerState = "unanswered" | "correct" | "wrong";

interface MultipleChoiceProps {
  question: string;
  options: string[];
  selected?: string;
  answerState?: AnswerState;
  correctAnswer?: string;
  onSelect: (option: string) => void;
  disabled?: boolean;
}

export function MultipleChoice({
  question,
  options,
  selected,
  answerState = "unanswered",
  correctAnswer,
  onSelect,
  disabled = false,
}: MultipleChoiceProps) {
  const getOptionStyle = (opt: string) => {
    if (answerState === "unanswered") {
      return selected === opt
        ? "border-kumi-blue bg-kumi-blue/10 border-b-4 border-b-kumi-blue-dark"
        : "border-black/10 bg-white hover:border-kumi-yellow hover:bg-kumi-yellow/10";
    }
    if (opt === correctAnswer) {
      return "border-kumi-green bg-kumi-green/20 border-b-4 border-b-kumi-green-dark";
    }
    if (opt === selected && answerState === "wrong") {
      return "border-kumi-coral bg-kumi-coral/20 border-b-4 border-b-kumi-coral-dark";
    }
    return "border-black/5 bg-gray-50 opacity-60";
  };

  return (
    <div className="space-y-5">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-kumi-text text-center leading-snug">
        {question}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
        {options.map((opt, i) => {
          const isCorrect =
            answerState !== "unanswered" && opt === correctAnswer;
          const isWrong = answerState === "wrong" && opt === selected;
          return (
            <button
              key={i}
              onClick={() => !disabled && onSelect(opt)}
              disabled={disabled}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-3xl border-2 shadow-sm",
                "font-bold text-left text-kumi-text text-lg",
                "transition-all duration-200 select-none",
                "quiz-option-idle",
                selected === opt &&
                  answerState === "unanswered" &&
                  "quiz-option-selected",
                !disabled && "cursor-pointer active:scale-95",
                disabled && "cursor-default",
                getOptionStyle(opt),
              )}
            >
              {/* Letter badge */}
              <span
                className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black",
                  selected === opt
                    ? "bg-kumi-blue text-white"
                    : "bg-black/10 text-kumi-text",
                )}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{opt}</span>
              {isCorrect && (
                <CheckCircle2 className="w-6 h-6 text-kumi-green-dark flex-shrink-0" />
              )}
              {isWrong && (
                <XCircle className="w-6 h-6 text-kumi-coral-dark flex-shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
