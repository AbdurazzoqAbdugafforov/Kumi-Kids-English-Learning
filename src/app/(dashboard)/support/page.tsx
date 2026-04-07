"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  MessageSquare,
  Send,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  Megaphone,
  Info,
  ShieldCheck,
} from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiBadge } from "@/components/ui/KumiBadge";

type SupportCategory = "problem" | "news" | "info";

interface SupportItem {
  _id: string;
  category?: SupportCategory;
  subject: string;
  message: string;
  reply?: string;
  repliedAt?: string;
  replyReadAt?: string;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

const categoryOptions: Array<{
  key: SupportCategory;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  cardClass: string;
}> = [
  {
    key: "problem",
    label: "Muammo",
    description: "Xatolik, ochilmayotgan bo'lim yoki texnik nosozlik",
    icon: AlertTriangle,
    cardClass: "bg-kumi-coral/10 border-kumi-coral/35",
  },
  {
    key: "news",
    label: "Yangilik",
    description: "Yangi g'oya, taklif yoki platforma bo'yicha fikr",
    icon: Megaphone,
    cardClass: "bg-kumi-blue/10 border-kumi-blue/35",
  },
  {
    key: "info",
    label: "Ma'lumot",
    description: "Qo'llanma, tartib yoki account haqida savol",
    icon: Info,
    cardClass: "bg-kumi-green/10 border-kumi-green/35",
  },
];

const categoryHelpText: Record<SupportCategory, string> = {
  problem: "Nima ishlamayotganini yozing: qaysi sahifa va qaysi tugma.",
  news: "Yangi g'oya yoki yaxshilash taklifini yozing.",
  info: "Qoida, funksiyalar yoki account bo'yicha savolingizni yozing.",
};

const subjectPlaceholder: Record<SupportCategory, string> = {
  problem: "Masalan: Test sahifasi ochilmayapti",
  news: "Masalan: Yangi mini-o'yin qo'shish taklifi",
  info: "Masalan: Parents mode qanday ishlaydi?",
};

const messagePlaceholder: Record<SupportCategory, string> = {
  problem:
    "Qadamlar bilan yozing: 1) qayerga kirdingiz 2) nima bosdingiz 3) qanday xato chiqdi.",
  news: "Taklifingizni yozing: nima qo'shilsa yaxshi bo'ladi va nega.",
  info: "Savolingizni batafsil yozing, imkon bo'lsa misol keltiring.",
};

function badgeVariantByCategory(category?: SupportCategory) {
  if (category === "problem") return "coral" as const;
  if (category === "news") return "blue" as const;
  return "green" as const;
}

function labelByCategory(category?: SupportCategory) {
  if (category === "problem") return "Muammo";
  if (category === "news") return "Yangilik";
  return "Ma'lumot";
}

export default function SupportPage() {
  const [category, setCategory] = useState<SupportCategory>("problem");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState("");
  const [error, setError] = useState("");
  const [history, setHistory] = useState<SupportItem[]>([]);
  const [selectedId, setSelectedId] = useState("");

  const loadHistory = async () => {
    try {
      const res = await fetch("/api/support", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) return;
      const incoming = (json.data?.messages ?? []) as SupportItem[];
      setHistory(incoming);
      setSelectedId((prev) => {
        if (prev && incoming.some((item) => item._id === prev)) return prev;
        const firstUnreadReply = incoming.find(
          (item) => item.reply && !item.replyReadAt,
        );
        if (firstUnreadReply) return firstUnreadReply._id;

        const firstWithReply = incoming.find((item) => item.reply);
        return firstWithReply?._id ?? incoming[0]?._id ?? "";
      });
    } catch {
      // ignore history errors for UI flow
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const markReplyRead = async (id: string) => {
    try {
      const res = await fetch("/api/support", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, markReplyRead: true }),
      });
      if (!res.ok) return;

      setHistory((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, replyReadAt: new Date().toISOString() }
            : item,
        ),
      );

      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("support-reply-read"));
      }
    } catch {
      // ignore soft-fail
    }
  };

  const selectedMessage =
    history.find((item) => item._id === selectedId) ?? null;

  useEffect(() => {
    if (selectedMessage?.reply && !selectedMessage.replyReadAt) {
      void markReplyRead(selectedMessage._id);
    }
  }, [
    selectedMessage?._id,
    selectedMessage?.reply,
    selectedMessage?.replyReadAt,
  ]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setInfo("");
    setError("");

    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanSubject.length < 3) {
      setError("Mavzu kamida 3 ta belgi bo'lishi kerak");
      return;
    }

    if (cleanMessage.length < 10) {
      setError("Xabar kamida 10 ta belgi bo'lishi kerak");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          subject: cleanSubject,
          message: cleanMessage,
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        setError(String(json.message ?? "Yuborishda xatolik"));
        return;
      }

      setSubject("");
      setMessage("");
      setInfo("Xabaringiz yuborildi. Tez orada javob beramiz.");
      await loadHistory();
    } catch {
      setError("Serverga ulanishda xatolik bo'ldi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <KumiCard
        bordered
        className="space-y-3 bg-gradient-to-r from-kumi-blue/10 via-kumi-green/10 to-kumi-yellow/10"
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="inline-flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-kumi-blue-dark" />
            <KumiCardTitle>Support</KumiCardTitle>
          </div>
          <KumiBadge size="sm" variant="blue" label="Yordam markazi" />
        </div>
        <p className="text-sm font-semibold text-kumi-muted">
          Savol yoki muammo bo'lsa yozing. Xabaringiz adminga tushadi.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div className="rounded-2xl border border-kumi-blue/35 bg-kumi-blue/10 px-3 py-2">
            <p className="text-xs font-black text-kumi-green-dark uppercase tracking-wide">
              1-qadam
            </p>
            <p className="text-sm font-bold text-kumi-text mt-1">
              Kategoriya tanlang
            </p>
          </div>
          <div className="rounded-2xl border border-kumi-yellow/35 bg-kumi-yellow/20 px-3 py-2">
            <p className="text-xs font-black text-kumi-blue-dark uppercase tracking-wide">
              2-qadam
            </p>
            <p className="text-sm font-bold text-kumi-text mt-1">
              Mavzuni aniq yozing
            </p>
          </div>
          <div className="rounded-2xl border border-kumi-green/35 bg-kumi-green/10 px-3 py-2">
            <p className="text-xs font-black text-kumi-yellow-dark uppercase tracking-wide">
              3-qadam
            </p>
            <p className="text-sm font-bold text-kumi-text mt-1">
              Xabarni batafsil yuboring
            </p>
          </div>
        </div>

        <p className="text-xs font-bold text-kumi-muted inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          Odatda javob vaqti: 1-24 soat. Sizning ma'lumotlaringiz himoyalanadi.
        </p>
      </KumiCard>

      <KumiCard bordered className="space-y-4">
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
              Kategoriya
            </label>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {categoryOptions.map((option) => {
                const Icon = option.icon;
                const active = category === option.key;

                return (
                  <button
                    type="button"
                    key={option.key}
                    onClick={() => setCategory(option.key)}
                    className={`rounded-2xl border px-3 py-2 text-left transition-all ${
                      active
                        ? `${option.cardClass} ring-2 ring-black/10`
                        : "bg-white border-black/10 hover:border-kumi-blue/30"
                    }`}
                  >
                    <p className="inline-flex items-center gap-1.5 text-sm font-black text-kumi-text">
                      <Icon className="w-4 h-4" /> {option.label}
                    </p>
                  </button>
                );
              })}
            </div>
            <p className="mt-1 text-xs font-semibold text-kumi-muted">
              {categoryHelpText[category]}
            </p>
          </div>

          <div>
            <label className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
              Mavzu
            </label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={subjectPlaceholder[category]}
              className="mt-1 w-full rounded-2xl border-2 border-kumi-blue/30 bg-white px-4 py-2.5 text-sm font-semibold text-kumi-text outline-none focus:border-kumi-blue"
              maxLength={120}
              required
            />
            <p className="mt-1 text-[11px] font-semibold text-kumi-muted">
              Mavzu qisqa va aniq bo'lsin ({subject.length}/120)
            </p>
          </div>

          <div>
            <label className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
              Xabar
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={messagePlaceholder[category]}
              className="mt-1 w-full min-h-[140px] rounded-2xl border-2 border-kumi-blue/30 bg-white px-4 py-3 text-sm font-semibold text-kumi-text outline-none focus:border-kumi-blue resize-y"
              maxLength={3000}
              required
            />
            <p className="mt-1 text-[11px] font-semibold text-kumi-muted">
              Iloji bo'lsa xatolik matni yoki screenshot tafsilotini ham yozing
              ({message.length}/3000)
            </p>
          </div>

          {error && (
            <p className="text-sm font-bold text-kumi-coral-dark">{error}</p>
          )}
          {info && (
            <p className="text-sm font-bold text-kumi-green-dark">{info}</p>
          )}

          <KumiButton
            type="submit"
            size="sm"
            variant="secondary"
            loading={loading}
            icon={<Send className="w-4 h-4" />}
          >
            Yuborish
          </KumiButton>
        </form>
      </KumiCard>

      <KumiCard bordered className="space-y-3">
        <KumiCardTitle className="text-xl">
          Yuborgan xabarlaringiz
        </KumiCardTitle>
        {history.length === 0 ? (
          <p className="text-sm font-semibold text-kumi-muted">
            Hali support xabari yuborilmagan.
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-3">
            <div className="space-y-2.5 max-h-[65vh] overflow-auto pr-1">
              {history.map((item) => (
                <button
                  key={item._id}
                  onClick={() => {
                    setSelectedId(item._id);
                    if (item.reply && !item.replyReadAt) {
                      void markReplyRead(item._id);
                    }
                  }}
                  className={`w-full rounded-2xl border px-4 py-3 text-left transition-all ${
                    selectedId === item._id
                      ? "bg-kumi-blue/10 border-kumi-blue/40"
                      : "bg-white border-black/10 hover:border-kumi-blue/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="inline-flex items-center gap-2">
                      <p className="font-black text-kumi-text">
                        {item.subject}
                      </p>
                      <KumiBadge
                        size="sm"
                        variant={badgeVariantByCategory(item.category)}
                        label={labelByCategory(item.category)}
                      />
                      {item.reply && !item.replyReadAt && (
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-kumi-coral" />
                      )}
                    </div>

                    {item.isRead ? (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-kumi-green-dark">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Ko'rildi
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-kumi-yellow-dark">
                        <Clock3 className="w-3.5 h-3.5" /> Kutilmoqda
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm font-semibold text-kumi-muted line-clamp-2">
                    {item.message}
                  </p>
                  <p className="mt-1 text-[11px] font-bold text-kumi-muted">
                    {new Date(item.createdAt).toLocaleString("en-US")}
                  </p>
                </button>
              ))}
            </div>

            {selectedMessage && (
              <div className="rounded-2xl border border-black/10 bg-white px-4 py-3 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="inline-flex items-center gap-2">
                    <p className="font-black text-kumi-text">
                      {selectedMessage.subject}
                    </p>
                    <KumiBadge
                      size="sm"
                      variant={badgeVariantByCategory(selectedMessage.category)}
                      label={labelByCategory(selectedMessage.category)}
                    />
                  </div>
                  {selectedMessage.reply ? (
                    selectedMessage.replyReadAt ? (
                      <KumiBadge
                        size="sm"
                        variant="green"
                        label="Javob o'qildi"
                      />
                    ) : (
                      <KumiBadge
                        size="sm"
                        variant="coral"
                        label="Yangi javob"
                      />
                    )
                  ) : (
                    <KumiBadge
                      size="sm"
                      variant="yellow"
                      label="Javob kutilmoqda"
                    />
                  )}
                </div>

                <div className="rounded-2xl bg-kumi-blue/5 border border-kumi-blue/20 p-3">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-kumi-blue-dark">
                    Sizning xabaringiz
                  </p>
                  <p className="mt-1 text-sm font-semibold text-kumi-text whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>

                {selectedMessage.reply && (
                  <div className="rounded-2xl bg-kumi-coral/10 border border-kumi-coral/25 p-3">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-kumi-coral-dark">
                      Admin javobi
                    </p>
                    <p className="mt-1 text-sm font-semibold text-kumi-text whitespace-pre-wrap">
                      {selectedMessage.reply}
                    </p>
                  </div>
                )}

                <p className="text-[11px] font-bold text-kumi-muted">
                  {new Date(selectedMessage.createdAt).toLocaleString("en-US")}
                </p>
              </div>
            )}
          </div>
        )}
      </KumiCard>
    </div>
  );
}
