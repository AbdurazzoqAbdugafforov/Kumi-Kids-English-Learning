"use client";

import Image from "next/image";
import { cn } from "@/shared/utils/utils";
import { CheckCircle2, XCircle } from "lucide-react";
import { AnswerState } from "./MultipleChoice";

interface PictureMatchingProps {
  question: string;
  imageUrl: string;
  options: string[];
  selected?: string;
  answerState?: AnswerState;
  correctAnswer?: string;
  onSelect: (option: string) => void;
  disabled?: boolean;
}

export function PictureMatching({
  question,
  imageUrl,
  options,
  selected,
  answerState = "unanswered",
  correctAnswer,
  onSelect,
  disabled = false,
}: PictureMatchingProps) {
  const getStyle = (opt: string) => {
    if (answerState === "unanswered") {
      return selected === opt
        ? "ring-4 ring-kumi-blue bg-kumi-blue/10"
        : "hover:ring-4 hover:ring-kumi-yellow bg-white";
    }
    if (opt === correctAnswer) return "ring-4 ring-kumi-green bg-kumi-green/20";
    if (opt === selected) return "ring-4 ring-kumi-coral bg-kumi-coral/20";
    return "opacity-50 bg-gray-50";
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-kumi-text text-center leading-snug">
        {question}
      </h2>

      {/* Image */}
      <div className="relative mx-auto w-full max-w-md aspect-video rounded-3xl overflow-hidden shadow-kumi border-2 border-black/10">
        <Image
          src={imageUrl}
          alt="Question image"
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 400px"
        />
      </div>

      {/* Options grid */}
      <div className="grid grid-cols-2 gap-3">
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
                "relative p-4 rounded-3xl border-2 border-black/10 shadow-sm",
                "font-bold text-kumi-text text-lg text-center",
                "transition-all duration-200 select-none",
                "quiz-option-idle",
                selected === opt &&
                  answerState === "unanswered" &&
                  "quiz-option-selected",
                !disabled && "cursor-pointer active:scale-95",
                getStyle(opt),
              )}
            >
              {opt}
              {isCorrect && (
                <CheckCircle2 className="absolute top-2 right-2 w-5 h-5 text-kumi-green-dark" />
              )}
              {isWrong && (
                <XCircle className="absolute top-2 right-2 w-5 h-5 text-kumi-coral-dark" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
