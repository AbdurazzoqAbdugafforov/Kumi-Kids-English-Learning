"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Send, X, Loader2, MessageCircle } from "lucide-react";
import { useAuth } from "@/frontend/components/providers/AuthProvider";

interface Message {
  role: "user" | "ai";
  text: string;
}

interface AiTutorProps {
  lessonId: string;
  lessonTitle: string;
  onClose: () => void;
}

export function AiTutor({ lessonId, lessonTitle, onClose }: AiTutorProps) {
  const { user } = useAuth();
  const isAdvanced = user?.plan === "pro" || user?.plan === "premium";

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: isAdvanced
        ? `Salom! 👋 Men "${lessonTitle}" darsi uchun Advanced AI Agentman.\n\nMenda quyidagilar bor:\n• Aqlli tushuntirish\n• Mini-quiz tuzish\n• Study plan berish\n• Reading va grammar bo'yicha chuqur yordam\n\nBoshlaymizmi? 🚀`
        : `Salom! 👋 Men "${lessonTitle}" darsi uchun AI o'qituvchiman.\n\nMendan so'rashingiz mumkin:\n• So'z ma'nosi\n• Grammatika qoidasi\n• Misol berish\n• Reading matni\n\nNima o'rganmoqchisiz? 😊`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const msg = input.trim();
    if (!msg || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: msg }]);
    setLoading(true);
    try {
      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, lessonId }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.reply ?? "Kechirasiz, javob bera olmadim." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Internet muammosi. Qayta urinib ko'ring." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    ...(isAdvanced
      ? [
          "Menga 3 bosqichli study plan tuz",
          "Shu darsdan mini quiz ber",
          "Xatolarimni topib ber",
          "Readingni sodda qilib tushuntir",
        ]
      : [
          "Bugungi so'zlar ro'yxati",
          "Grammatika qoidasi",
          "Misol ber",
          "Reading matni ko'rsat",
        ]),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div
        className="w-full max-w-md rounded-3xl bg-white shadow-2xl border-2 border-purple-200 flex flex-col"
        style={{ maxHeight: "85vh" }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-black/8">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-extrabold text-kumi-text text-sm">AI Tutor</p>
            <p className="text-xs text-kumi-muted font-semibold truncate">
              {lessonTitle} {isAdvanced ? "• Advanced" : "• Basic"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-black/8 flex items-center justify-center hover:bg-black/15 transition-colors"
          >
            <X className="w-4 h-4 text-kumi-muted" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "ai" && (
                <div className="w-6 h-6 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mr-2 shrink-0 mt-1">
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm font-semibold whitespace-pre-wrap ${
                  m.role === "user"
                    ? "bg-kumi-blue text-white rounded-tr-sm"
                    : "bg-black/5 text-kumi-text rounded-tl-sm"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="w-6 h-6 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mr-2 shrink-0 mt-1">
                <Bot className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="bg-black/5 rounded-2xl rounded-tl-sm px-3 py-2 flex items-center gap-1">
                <Loader2 className="w-4 h-4 animate-spin text-kumi-muted" />
                <span className="text-xs text-kumi-muted font-semibold">
                  Yozilmoqda...
                </span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick questions */}
        <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto scrollbar-hide">
          {quickQuestions.map((q) => (
            <button
              key={q}
              onClick={() => {
                setInput(q);
              }}
              className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="flex gap-2 px-4 pb-4 pt-1">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send();
              }
            }}
            placeholder="Savol bering..."
            className="flex-1 rounded-2xl border-2 border-black/12 bg-black/3 px-3 py-2 text-sm font-semibold focus:outline-none focus:border-purple-300"
          />
          <button
            onClick={() => void send()}
            disabled={!input.trim() || loading}
            className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center disabled:opacity-40 transition-opacity"
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface AiTutorButtonProps {
  lessonId: string;
  lessonTitle: string;
}

export function AiTutorButton({ lessonId, lessonTitle }: AiTutorButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform relative group"
        title="AI Tutor"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </button>

      {open && (
        <AiTutor
          lessonId={lessonId}
          lessonTitle={lessonTitle}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
