"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiCard } from "@/frontend/components/ui/KumiCard";
import { useAuth } from "@/frontend/components/providers/AuthProvider";
import { markLessonCompleted } from "@/frontend/features/lessons/progress";

// Types for the Gamified Lesson
type LessonData = {
  id: string;
  title: string;
  topic: string;
  steps: {
    warmUpHook: { visual: string; audio: string };
    vocabulary: Array<{
      word: string;
      emoji: string;
      phonetic: string;
      example: string;
    }>;
    microGrammar: { concept: string; explanation: string; examples: string[] };
    games: {
      game1: { instruction: string; target: string; options: string[] };
      game2: { instruction: string; correct: string; options: string[] };
    };
    speaking: {
      instruction: string;
      sentences: { text: string; hint: string }[];
    };
    quiz: Array<{ q: string; options: string[]; answer: string }>;
    reward: { xp: number; stars: number; item: string };
  };
};

export default function KidsLessonRunner({ lesson }: { lesson: LessonData }) {
  const router = useRouter();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState<
    | "hook"
    | "vocab"
    | "grammar"
    | "game1"
    | "game2"
    | "speaking"
    | "quiz"
    | "reward"
  >("hook");
  const [vocabIndex, setVocabIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizLocked, setQuizLocked] = useState(false);
  const [gameError, setGameError] = useState<string | null>(null);

  useEffect(() => {
    if (currentStep === "reward") {
      markLessonCompleted(lesson.id, user?.id);
    }
  }, [currentStep, lesson.id, user?.id]);

  const nextStep = (step: typeof currentStep) => {
    setGameError(null);
    setCurrentStep(step);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-[85vh] justify-center relative">
      
      {/* Progress Bar (Always visible after hook) */}
      {currentStep !== "hook" && currentStep !== "reward" && (
        <div className="absolute top-4 left-0 w-full px-8">
          <div className="w-full bg-gray-200 rounded-full h-6 mb-4 overflow-hidden border-2 border-white shadow-inner">
             {/* Simple logic to just show progress moving forward */}
             <div 
               className="bg-sky-400 h-6 rounded-full transition-all duration-500 relative flex items-center justify-end pr-2 overflow-hidden" 
               style={{ 
                 width: 
                   currentStep === "vocab" ? "20%" :
                   currentStep === "grammar" ? "40%" :
                   currentStep === "game1" ? "60%" :
                   currentStep === "game2" ? "70%" :
                   currentStep === "speaking" ? "80%" :
                   "95%" 
               }}
             >
                {/* Shine effect on progress bar */}
                <div className="absolute top-0 bottom-0 left-0 right-0 bg-white/20 w-full h-full transform -skew-x-[45deg] scale-150 animate-[translate-x-full_2s_infinite]"></div>
                <span className="text-sm">🌟</span>
             </div>
          </div>
        </div>
      )}

      {/* 1. Warm-up Hook */}
      {currentStep === "hook" && (
        <div className="text-center space-y-6 animate-in slide-in-from-bottom flex flex-col items-center">
          <div className="bg-white/80 backdrop-blur-sm px-8 py-4 rounded-[3rem] shadow-xl border-4 border-white mb-6">
            <h1 className="text-5xl md:text-6xl font-black text-sky-500 drop-shadow-sm mb-2">
              {lesson.title}
            </h1>
            <p className="text-2xl font-bold text-yellow-500">{lesson.topic}</p>
          </div>
          
          {/* Big Animation Area */}
          <div className="relative w-64 h-64 flex justify-center items-center">
            {/* Pulsing ring behind */}
            <div className="absolute inset-0 bg-yellow-300 rounded-full opacity-50 animate-ping"></div>
            <div className="text-9xl relative z-10 animate-bounce drop-shadow-2xl">
              👽
            </div>
            <div className="absolute -right-4 -top-4 text-7xl animate-pulse">✨</div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-2xl border-[6px] border-yellow-400 relative">
            {/* Chat bubble tail */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[30px] border-b-yellow-400"></div>
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[20px] border-b-white z-10"></div>

            <p className="text-2xl font-bold text-gray-700 leading-relaxed">
              {lesson.steps.warmUpHook.visual}
            </p>
            <div className="mt-6 bg-yellow-50 p-4 rounded-xl border-2 border-yellow-200">
               <p className="text-2xl text-yellow-600 font-extrabold italic">
                 "{lesson.steps.warmUpHook.audio}"
               </p>
            </div>
          </div>
          
          <button
            onClick={() => nextStep("vocab")}
            className="text-3xl font-black text-white bg-green-500 hover:bg-green-400 px-16 py-6 rounded-[2rem] mt-10 active:scale-95 transition-transform shadow-[0_8px_0_#16a34a] hover:shadow-[0_6px_0_#16a34a] hover:translate-y-1 active:shadow-none active:translate-y-2 border-4 border-white"
          >
            Start Adventure! 🚀
          </button>
        </div>
      )}

      {/* 2. Vocabulary */}
      {currentStep === "vocab" && (
        <div className="w-full text-center animate-in slide-in-from-right mt-10 flex flex-col items-center">
          <div className="inline-flex items-center justify-center gap-4 bg-white/90 px-8 py-3 rounded-full shadow-md mb-10 border-4 border-green-200">
            <span className="text-3xl">🎴</span>
            <h2 className="text-4xl font-black text-green-600">
              New Words ({vocabIndex + 1}/{lesson.steps.vocabulary.length})
            </h2>
          </div>

          <div className="relative w-full max-w-md perspective-1000">
            {/* The Flashcard */}
            <div className="bg-white p-12 rounded-[3rem] border-8 border-green-400 shadow-[0_10px_30px_rgba(0,0,0,0.15)] flex flex-col items-center transform transition-transform hover:scale-105 active:scale-95 cursor-pointer relative z-10">
              <div className="text-[9rem] mb-6 drop-shadow-lg transform hover:-translate-y-4 hover:rotate-12 transition-all duration-300">
                {lesson.steps.vocabulary[vocabIndex].emoji}
              </div>
              <h3 className="text-5xl font-black text-gray-800 tracking-tight">
                {lesson.steps.vocabulary[vocabIndex].word}
              </h3>
              <div className="bg-gray-100 px-6 py-2 rounded-full mt-4">
                <p className="text-2xl text-gray-600 font-mono font-bold tracking-widest">
                  {lesson.steps.vocabulary[vocabIndex].phonetic}
                </p>
              </div>
              <p className="text-2xl font-bold text-sky-500 mt-8 italic text-center leading-tight">
                "{lesson.steps.vocabulary[vocabIndex].example}"
              </p>
            </div>
            
            {/* Stack effect behind flashcard */}
            <div className="absolute top-4 w-full h-full bg-white rounded-[3rem] border-8 border-green-300 -z-10 rotate-3"></div>
            <div className="absolute top-8 w-full h-full bg-white rounded-[3rem] border-8 border-green-200 -z-20 -rotate-3"></div>

            {/* Tap to flip hint (visual only) */}
            <div className="absolute -right-16 top-1/2 -translate-y-1/2 text-5xl animate-ping z-20">👈</div>
          </div>

          <div className="mt-16 flex w-full max-w-md z-20">
            {vocabIndex < lesson.steps.vocabulary.length - 1 ? (
              <button 
                onClick={() => setVocabIndex((v) => v + 1)}
                className="w-full text-3xl font-black text-white bg-sky-500 px-8 py-5 rounded-[2rem] active:scale-95 transition-transform shadow-[0_8px_0_#0284c7] border-4 border-white"
              >
                Next Word ➔
              </button>
            ) : (
              <button
                onClick={() => nextStep("grammar")}
                className="w-full text-3xl font-black text-white bg-green-500 px-8 py-5 rounded-[2rem] active:scale-95 transition-transform shadow-[0_8px_0_#16a34a] border-4 border-white animate-bounce"
              >
                Awesome! Next ✨
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3. Grammar */}
      {currentStep === "grammar" && (
        <div className="w-full text-center animate-in zoom-in-95 mt-12 flex flex-col items-center">
          <div className="inline-flex items-center justify-center gap-4 bg-white/90 px-8 py-3 rounded-full shadow-md mb-12 border-4 border-purple-200">
             <span className="text-4xl text-purple-500">🪄</span>
             <h2 className="text-4xl font-black text-purple-600">Magic Rule</h2>
          </div>

          <div className="bg-white p-10 rounded-[3rem] w-full max-w-2xl border-8 border-purple-400 shadow-2xl relative">
            <div className="absolute -top-16 -left-8 text-[6rem] rotate-12 z-10 animate-pulse">🧙‍♂️</div>
            
            <h3 className="text-5xl font-black text-purple-800 mb-6 drop-shadow-sm mt-4">
              {lesson.steps.microGrammar.concept}
            </h3>
            <p className="text-2xl font-bold text-gray-500 mb-8 border-b-4 border-dashed border-gray-200 pb-8">
              {lesson.steps.microGrammar.explanation}
            </p>
            
            <div className="space-y-4">
              {lesson.steps.microGrammar.examples.map((ex, i) => (
                <div
                  key={i}
                  className="bg-purple-50 p-6 rounded-2xl border-2 border-purple-200 flex items-center gap-6 transform transition-transform hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="bg-white rounded-full p-2 shadow-sm text-3xl">✅</div> 
                  <span className="text-2xl font-bold text-gray-800">{ex}</span>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => nextStep("game1")}
            className="w-full max-w-sm text-3xl font-black text-white bg-purple-500 px-8 py-6 rounded-[2rem] mt-12 active:scale-95 transition-transform shadow-[0_8px_0_#A855F7] border-4 border-white"
          >
            Play Game! 🎮
          </button>
        </div>
      )}

      {/* 4. Games */}
      {currentStep === "game1" && (
        <div className="w-full text-center animate-in slide-in-from-bottom mt-10">
          <div className="inline-flex items-center justify-center gap-4 bg-white/90 px-8 py-3 rounded-full shadow-md mb-8 border-4 border-orange-200">
            <span className="text-3xl text-orange-500">🎯</span>
            <h2 className="text-4xl font-black text-orange-500">Feed Him!</h2>
          </div>
          
          <div className="bg-white/80 p-4 rounded-3xl mx-auto max-w-2xl mb-12 shadow border-2 border-white">
            <p className="text-2xl font-bold text-gray-700">{lesson.steps.games.game1.instruction}</p>
          </div>

          {/* Simple Target representation */}
          <div className="flex flex-col items-center justify-center mb-16 relative group cursor-pointer hover:scale-110 transition-transform">
             <div className="text-[10rem] group-hover:animate-ping z-10 relative">🧌</div>
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-black/10 rounded-full blur-xl -z-10"></div>
             <div className="absolute -bottom-4 bg-white px-4 py-1 rounded-full text-orange-500 font-bold border-2 border-orange-200">Drop Here 👇</div>
          </div>

          {gameError && (
            <p className="mb-4 text-lg font-extrabold text-rose-500">
              {gameError}
            </p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {lesson.steps.games.game1.options.map((opt, i) => (
              <button
                key={i}
                className="bg-white hover:bg-orange-50 hover:scale-105 h-32 md:h-40 text-4xl font-black rounded-3xl border-[6px] border-orange-300 shadow-[0_8px_0_#fdba74] active:shadow-none active:translate-y-2 transition-all flex items-center justify-center p-4 text-gray-800"
                onClick={() => {
                  const target = lesson.steps.games.game1.target.toLowerCase();
                  if (opt.toLowerCase().includes(target) || target.includes(opt.toLowerCase())) {
                    nextStep("game2");
                  } else {
                    setGameError("Qayta urinib ko'ring! 😊");
                  }
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === "game2" && (
        <div className="w-full text-center animate-in slide-in-from-bottom mt-10">
          <div className="inline-flex items-center justify-center gap-4 bg-white/90 px-8 py-3 rounded-full shadow-md mb-8 border-4 border-blue-200">
            <span className="text-3xl text-blue-500">🤔</span>
            <h2 className="text-4xl font-black text-blue-500">Choose Wisely</h2>
          </div>
          
          <div className="bg-white/80 p-6 rounded-[2rem] mx-auto max-w-xl mb-12 shadow border-2 border-white">
            <p className="text-3xl font-black text-sky-800">{lesson.steps.games.game2.instruction}</p>
          </div>

          {gameError && (
            <p className="mb-4 text-lg font-extrabold text-rose-500">
              {gameError}
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {lesson.steps.games.game2.options.map((opt, i) => (
              <button
                key={i}
                className="bg-white group relative hover:scale-105 h-48 md:h-56 rounded-[2rem] border-[6px] border-blue-300 shadow-[0_10px_0_#93c5fd] active:shadow-none active:translate-y-2 transition-all flex flex-col items-center justify-center p-6 text-gray-800"
                onClick={() => {
                  const correct = lesson.steps.games.game2.correct.toLowerCase();
                  if (opt.toLowerCase().includes(correct) || correct.includes(opt.toLowerCase())) {
                    nextStep("speaking");
                  } else {
                    setGameError("Qayta urinib ko'ring! 😊");
                  }
                }}
              >
                {/* Splitting the emoji and text assuming the format is "🍎 Apple" */}
                {opt.includes(" ") ? (
                  <>
                     <span className="text-7xl block mb-2 group-hover:-translate-y-2 transition-transform">{opt.split(" ")[0]}</span>
                     <span className="text-2xl font-black">{opt.split(" ").slice(1).join(" ")}</span>
                  </>
                ) : (
                  <span className="text-4xl font-black">{opt}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 5. Speaking */}
      {currentStep === "speaking" && (
        <div className="w-full text-center flex flex-col items-center animate-in slide-in-from-bottom mt-10">
          <div className="inline-flex items-center justify-center gap-4 bg-white/90 px-8 py-3 rounded-full shadow-md mb-8 border-4 border-rose-200">
            <span className="text-4xl text-rose-500">🗣️</span>
            <h2 className="text-4xl font-black text-rose-500">Speak to Kumi!</h2>
          </div>
          
          <div className="text-9xl mb-6 animate-pulse">👽</div>
          
          <p className="text-2xl font-bold bg-white/80 py-2 px-6 rounded-full border-2 border-white mb-10 shadow-sm text-gray-700">
            {lesson.steps.speaking.instruction}
          </p>

          <div className="w-full max-w-3xl space-y-6">
            {lesson.steps.speaking.sentences.map((s, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-[2rem] border-[6px] border-rose-100 shadow-lg flex items-center justify-between group flex-col sm:flex-row gap-4"
              >
                <div className="text-left flex-1">
                   <p className="text-3xl font-black text-gray-800 mb-1">{s.text}</p>
                   <p className="text-xl font-bold text-gray-400 bg-gray-100 py-1 px-4 rounded-xl inline-block font-mono tracking-widest">{s.hint}</p>
                </div>
                
                {/* Visual Mic Button */}
                <button className="bg-rose-500 text-white w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-[0_6px_0_#be123c] active:shadow-none active:translate-y-1 hover:bg-rose-400 transition-all border-4 border-rose-200 shrink-0">
                  🎤
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={() => nextStep("quiz")}
            className="w-full max-w-sm text-3xl font-black text-white bg-sky-500 px-8 py-6 rounded-[2rem] mt-16 active:scale-95 transition-transform shadow-[0_8px_0_#0284c7] border-4 border-white"
          >
            Perfect! Next ⏭️
          </button>
        </div>
      )}

      {/* 6. Quiz */}
      {currentStep === "quiz" && (
        <div className="w-full text-center animate-in zoom-in mt-10 flex flex-col items-center">
          
          <div className="flex justify-between w-full max-w-2xl mb-8 items-center bg-white/60 p-4 rounded-3xl border-2 border-white shadow-sm">
             <div className="flex items-center gap-3">
               <span className="text-4xl">✍️</span>
               <span className="text-3xl font-black text-indigo-600">Quiz</span>
             </div>
             
             <div className="bg-indigo-100 text-indigo-800 font-bold px-6 py-2 rounded-full text-xl shadow-inner">
               Question {quizIndex + 1} of {lesson.steps.quiz.length}
             </div>
             
             {/* Score tracker */}
             <div className="flex items-center gap-2">
               <span className="text-3xl">⭐</span>
               <span className="text-3xl font-black text-yellow-500">{quizScore}</span>
             </div>
          </div>

          <div className="bg-white p-12 rounded-[3rem] border-[6px] border-indigo-300 shadow-2xl w-full max-w-2xl">
            <h3 className="text-4xl font-black mb-10 text-gray-800 leading-tight">
              {lesson.steps.quiz[quizIndex].q}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {lesson.steps.quiz[quizIndex].options.map((opt, i) => (
                <button
                  key={i}
                  disabled={quizLocked}
                  className="bg-indigo-50 hover:bg-indigo-100 disabled:opacity-60 h-24 md:h-32 rounded-2xl border-4 text-2xl font-bold border-indigo-200 text-indigo-900 shadow-[0_6px_0_#c7d2fe] active:shadow-none active:translate-y-1 transition-all flex items-center justify-center p-4 hover:scale-105"
                  onClick={() => {
                    if (quizLocked) return;
                    setQuizLocked(true);
                    const isCorrect = opt === lesson.steps.quiz[quizIndex].answer;
                    if (isCorrect) setQuizScore((s) => s + 1);

                    setTimeout(() => {
                      if (quizIndex < lesson.steps.quiz.length - 1) {
                        setQuizIndex((idx) => idx + 1);
                      } else {
                        nextStep("reward");
                      }
                      setQuizLocked(false);
                    }, 400);
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. Reward */}
      {currentStep === "reward" && (
        <div className="w-full text-center space-y-6 flex flex-col items-center animate-in zoom-in-105 mt-20 relative">
          
          {/* Confetti background simulation */}
          <div className="absolute inset-0 flex items-center justify-center -z-10 overflow-hidden pointer-events-none">
             <div className="w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-300/40 to-transparent"></div>
          </div>

          <h2 className="text-6xl md:text-8xl font-black text-yellow-400 drop-shadow-[0_4px_0_#ca8a04] mb-8 z-10 animate-bounce text-stroke-white text-stroke-2">
            You Did It! 🎉
          </h2>
          
          <div className="flex gap-6 mb-12 z-10">
            {[...Array(lesson.steps.reward.stars)].map((_, i) => (
              <div 
                key={i} 
                className="text-8xl md:text-9xl drop-shadow-2xl animate-[spin_2s_linear_infinite]"
                style={{ animationDirection: i % 2 === 0 ? "normal" : "reverse" }}
              >
                ⭐
              </div>
            ))}
          </div>

          <div className="bg-white p-12 rounded-[3.5rem] border-8 border-yellow-400 shadow-[0_20px_0_#ca8a04] w-full max-w-xl relative z-10 mt-10">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-yellow-500 text-white font-black text-2xl px-8 py-3 rounded-full border-4 border-white shadow-lg whitespace-nowrap">
               Rewards Unlocked
            </div>
            
            <p className="text-4xl font-extrabold text-green-500 mb-8 flex items-center justify-center gap-4">
              <span className="text-5xl">⚡</span> +{lesson.steps.reward.xp} XP
            </p>
            
            <div className="bg-gray-50 rounded-3xl p-6 border-4 border-gray-200">
              <p className="text-xl font-bold text-gray-400 mb-4 uppercase tracking-widest">New Item!</p>
              <div className="flex items-center justify-center gap-6">
                 {/* Visual parsing of "🧢 Red Apple Hat" */}
                 <span className="text-[6rem] animate-pulse drop-shadow-lg">
                   {lesson.steps.reward.item.split(" ")[0]}
                 </span>
                 <p className="text-3xl font-black text-gray-800 text-left leading-tight">
                   {lesson.steps.reward.item.split(" ").slice(1).join(" ")}
                 </p>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => router.push("/lessons")}
            className="w-full max-w-lg text-3xl font-black text-white bg-blue-500 px-8 py-8 rounded-[3rem] mt-16 active:scale-95 transition-transform shadow-[0_10px_0_#1d4ed8] border-[6px] border-white z-10"
          >
            Continue Map 🗺️
          </button>
        </div>
      )}

    </div>
  );
}
