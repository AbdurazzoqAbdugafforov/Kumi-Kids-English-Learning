"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Inbox,
  RefreshCw,
  MailOpen,
  Mail,
  Search,
  AlertTriangle,
  Megaphone,
  Info,
} from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";

type SupportCategory = "problem" | "news" | "info";

interface SupportMessageItem {
  _id: string;
  userName: string;
  userEmail: string;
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

function badgeVariantByCategory(category?: SupportCategory) {
  if (category === "problem") return "coral" as const;
  if (category === "news") return "blue" as const;
  return "green" as const;
}

function labelByCategory(category?: SupportCategory) {
  if (category === "problem") return "Muammo";
  if (category === "news") return "Newlik";
  return "Ma'lumot";
}

export default function AdminSupportPage() {
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState("");
  const [messages, setMessages] = useState<SupportMessageItem[]>([]);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [sortBy, setSortBy] = useState<"unread_new" | "new" | "old">(
    "unread_new",
  );
  const [categoryFilter, setCategoryFilter] = useState<"all" | SupportCategory>(
    "all",
  );
  const [selectedId, setSelectedId] = useState("");
  const [replyDraft, setReplyDraft] = useState("");
  const [info, setInfo] = useState("");

  const loadMessages = useCallback(async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/support?sort=${sortBy}`, {
        cache: "no-store",
      });
      const json = await res.json();
      if (!res.ok) {
        setError(String(json.message ?? "Xabarlarni olishda xatolik"));
        setMessages([]);
        setSelectedId("");
        return;
      }
      const incoming = (json.data?.messages ?? []) as SupportMessageItem[];
      setMessages(incoming);
      setSelectedId((prev) => {
        if (prev && incoming.some((item) => item._id === prev)) return prev;
        return incoming[0]?._id || "";
      });
    } catch {
      setError("Serverga ulanishda xatolik");
      setMessages([]);
      setSelectedId("");
    } finally {
      setLoading(false);
    }
  }, [sortBy]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const unreadCount = useMemo(
    () => messages.filter((message) => !message.isRead).length,
    [messages],
  );

  const readCount = useMemo(
    () => messages.filter((message) => message.isRead).length,
    [messages],
  );

  const filteredMessages = useMemo(() => {
    const lowered = query.trim().toLowerCase();

    const filtered = messages.filter((item) => {
      const passFilter =
        filter === "all" ||
        (filter === "unread" && !item.isRead) ||
        (filter === "read" && item.isRead);

      const passCategory =
        categoryFilter === "all" ||
        (item.category ?? "problem") === categoryFilter;

      if (!passFilter || !passCategory) return false;
      if (!lowered) return true;

      return (
        item.subject.toLowerCase().includes(lowered) ||
        item.message.toLowerCase().includes(lowered) ||
        item.userName.toLowerCase().includes(lowered) ||
        item.userEmail.toLowerCase().includes(lowered)
      );
    });

    return filtered;
  }, [messages, filter, categoryFilter, query]);

  const selectedMessage = useMemo(
    () =>
      filteredMessages.find((item) => item._id === selectedId) ||
      filteredMessages[0] ||
      null,
    [filteredMessages, selectedId],
  );

  useEffect(() => {
    setReplyDraft(selectedMessage?.reply ?? "");
  }, [selectedMessage?._id, selectedMessage?.reply]);

  const setReadState = async (id: string, isRead: boolean) => {
    setSavingId(id);
    try {
      const res = await fetch("/api/admin/support", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isRead }),
      });
      if (!res.ok) return;
      setMessages((prev) =>
        prev.map((message) =>
          message._id === id
            ? {
                ...message,
                isRead,
                readAt: isRead ? new Date().toISOString() : undefined,
              }
            : message,
        ),
      );
      setSelectedId(id);
    } finally {
      setSavingId("");
    }
  };

  const saveReply = async () => {
    if (!selectedMessage) {
      setError("Avval xabarni tanlang");
      return;
    }
    const cleanReply = replyDraft.trim();
    if (!cleanReply) {
      setError("Javob matnini kiriting");
      return;
    }
    setError("");
    setInfo("");
    setSavingId(selectedMessage._id);
    try {
      const res = await fetch("/api/admin/support", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selectedMessage._id, reply: cleanReply }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(String(json.message ?? "Javob yuborilmadi"));
        return;
      }

      const updated = json.data?.message as
        | {
            _id: string;
            reply?: string;
            repliedAt?: string;
            replyReadAt?: string;
            isRead?: boolean;
            readAt?: string;
          }
        | undefined;

      setMessages((prev) =>
        prev.map((item) =>
          item._id === selectedMessage._id
            ? {
                ...item,
                reply:
                  updated?.reply !== undefined ? updated.reply : cleanReply,
                repliedAt:
                  updated?.repliedAt !== undefined
                    ? updated.repliedAt
                    : new Date().toISOString(),
                replyReadAt: updated?.replyReadAt,
                isRead:
                  updated?.isRead !== undefined ? updated.isRead : item.isRead,
                readAt:
                  updated?.readAt !== undefined ? updated.readAt : item.readAt,
              }
            : item,
        ),
      );
      setReplyDraft(cleanReply);
      setInfo("Javob muvaffaqiyatli yuborildi");
      await loadMessages();
    } catch {
      setError("Javob yuborishda xatolik");
    } finally {
      setSavingId("");
    }
  };

  return (
    <div className="space-y-5 animate-slide-up">
      <KumiCard
        bordered
        className="space-y-3 bg-gradient-to-r from-kumi-blue/5 to-kumi-green/5"
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="inline-flex items-center gap-2">
            <Inbox className="w-5 h-5 text-kumi-blue-dark" />
            <KumiCardTitle>Support Inbox</KumiCardTitle>
          </div>
          <div className="flex items-center gap-2">
            <KumiBadge
              size="sm"
              variant="yellow"
              label={`${unreadCount} yangi`}
            />
            <KumiBadge
              size="sm"
              variant="green"
              label={`${readCount} o'qilgan`}
            />
            <KumiBadge
              size="sm"
              variant="purple"
              label={`${messages.length} jami`}
            />
            <KumiButton
              size="sm"
              variant="outline"
              icon={<RefreshCw className="w-4 h-4" />}
              onClick={loadMessages}
            >
              Newlash
            </KumiButton>
          </div>
        </div>
        <p className="text-sm font-semibold text-kumi-muted">
          Bu yerda foydalanuvchilarning support xabarlari ko'rinadi va
          saralanadi.
        </p>
      </KumiCard>

      {error && (
        <KumiCard bordered variant="coral">
          <p className="text-sm font-bold text-kumi-coral-dark">{error}</p>
        </KumiCard>
      )}

      {info && (
        <KumiCard bordered variant="green">
          <p className="text-sm font-bold text-kumi-green-dark">{info}</p>
        </KumiCard>
      )}

      <KumiCard bordered className="space-y-3">
        <div className="flex flex-col lg:flex-row gap-2 lg:items-center lg:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="w-4 h-4 text-kumi-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search: mavzu, ism, email..."
              className="w-full rounded-2xl border-2 border-kumi-blue/25 bg-white py-2 pl-9 pr-3 text-sm font-semibold text-kumi-text outline-none focus:border-kumi-blue"
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
              Saralash
            </label>
            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as "unread_new" | "new" | "old")
              }
              className="rounded-xl border-2 border-kumi-blue/25 bg-white px-3 py-2 text-sm font-bold text-kumi-text outline-none focus:border-kumi-blue"
            >
              <option value="unread_new">New + o'qilmagan oldin</option>
              <option value="new">Avval yangi</option>
              <option value="old">Avval eski</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            <KumiButton
              size="sm"
              variant={filter === "all" ? "secondary" : "outline"}
              onClick={() => setFilter("all")}
            >
              Allsi
            </KumiButton>
            <KumiButton
              size="sm"
              variant={filter === "unread" ? "secondary" : "outline"}
              onClick={() => setFilter("unread")}
            >
              O'qilmagan
            </KumiButton>
            <KumiButton
              size="sm"
              variant={filter === "read" ? "secondary" : "outline"}
              onClick={() => setFilter("read")}
            >
              O'qilgan
            </KumiButton>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <KumiButton
            size="sm"
            variant={categoryFilter === "all" ? "secondary" : "outline"}
            onClick={() => setCategoryFilter("all")}
          >
            All kategoriya
          </KumiButton>
          <KumiButton
            size="sm"
            variant={categoryFilter === "problem" ? "secondary" : "outline"}
            icon={<AlertTriangle className="w-4 h-4" />}
            onClick={() => setCategoryFilter("problem")}
          >
            Muammo
          </KumiButton>
          <KumiButton
            size="sm"
            variant={categoryFilter === "news" ? "secondary" : "outline"}
            icon={<Megaphone className="w-4 h-4" />}
            onClick={() => setCategoryFilter("news")}
          >
            Newlik
          </KumiButton>
          <KumiButton
            size="sm"
            variant={categoryFilter === "info" ? "secondary" : "outline"}
            icon={<Info className="w-4 h-4" />}
            onClick={() => setCategoryFilter("info")}
          >
            Ma'lumot
          </KumiButton>
        </div>

        {loading ? (
          <p className="text-sm font-semibold text-kumi-muted">
            Yuklanmoqda...
          </p>
        ) : filteredMessages.length === 0 ? (
          <p className="text-sm font-semibold text-kumi-muted">
            Filtr bo'yicha xabar topilmadi.
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-3">
            <div className="space-y-2 max-h-[65vh] overflow-auto pr-1">
              {filteredMessages.map((item) => {
                const active = selectedMessage?._id === item._id;
                return (
                  <button
                    key={item._id}
                    onClick={() => setSelectedId(item._id)}
                    className={`w-full text-left rounded-2xl border px-3 py-2.5 transition-all ${
                      active
                        ? "bg-kumi-blue/10 border-kumi-blue/40"
                        : item.isRead
                          ? "bg-white border-black/10 hover:border-kumi-blue/30"
                          : "bg-kumi-yellow/10 border-kumi-yellow/40 hover:border-kumi-blue/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 min-w-0">
                        <p className="text-sm font-black text-kumi-text line-clamp-1">
                          {item.subject}
                        </p>
                        <KumiBadge
                          size="sm"
                          variant={badgeVariantByCategory(item.category)}
                          label={labelByCategory(item.category)}
                        />
                      </div>
                      {!item.isRead && (
                        <span className="inline-block w-2 h-2 rounded-full bg-kumi-coral" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] font-bold text-kumi-muted line-clamp-1">
                      {item.userName} · {item.userEmail}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-kumi-muted line-clamp-2">
                      {item.message}
                    </p>
                  </button>
                );
              })}
            </div>

            {selectedMessage && (
              <div
                className={`rounded-2xl border px-4 py-3 ${
                  selectedMessage.isRead
                    ? "bg-white border-black/10"
                    : "bg-kumi-yellow/10 border-kumi-yellow/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <div className="inline-flex items-center gap-2">
                      <p className="text-base font-black text-kumi-text">
                        {selectedMessage.subject}
                      </p>
                      <KumiBadge
                        size="sm"
                        variant={badgeVariantByCategory(
                          selectedMessage.category,
                        )}
                        label={labelByCategory(selectedMessage.category)}
                      />
                    </div>
                    <p className="text-xs font-bold text-kumi-muted">
                      {selectedMessage.userName} · {selectedMessage.userEmail}
                    </p>
                  </div>

                  <KumiButton
                    size="sm"
                    variant={selectedMessage.isRead ? "outline" : "secondary"}
                    loading={savingId === selectedMessage._id}
                    icon={
                      selectedMessage.isRead ? (
                        <Mail className="w-4 h-4" />
                      ) : (
                        <MailOpen className="w-4 h-4" />
                      )
                    }
                    onClick={() =>
                      setReadState(selectedMessage._id, !selectedMessage.isRead)
                    }
                  >
                    {selectedMessage.isRead
                      ? "O'qilmagan qilish"
                      : "O'qildi deb belgilash"}
                  </KumiButton>
                </div>

                <p className="mt-3 text-sm font-semibold text-kumi-text whitespace-pre-wrap min-h-[220px]">
                  {selectedMessage.message}
                </p>

                <div className="rounded-2xl bg-kumi-blue/5 border border-kumi-blue/20 p-3 space-y-2">
                  <p className="text-xs font-extrabold text-kumi-text uppercase tracking-wide">
                    Javob yozish
                  </p>
                  <textarea
                    value={replyDraft}
                    onChange={(event) => setReplyDraft(event.target.value)}
                    placeholder="Bu xabarga javob yozing..."
                    className="w-full min-h-[120px] rounded-2xl border-2 border-kumi-blue/25 bg-white px-3 py-2 text-sm font-semibold text-kumi-text outline-none focus:border-kumi-blue resize-y"
                  />
                  <div className="flex items-center gap-2 flex-wrap">
                    <KumiButton
                      size="sm"
                      variant="secondary"
                      loading={savingId === selectedMessage._id}
                      disabled={savingId === selectedMessage._id}
                      onClick={saveReply}
                    >
                      Javobni yuborish
                    </KumiButton>
                    <KumiButton
                      size="sm"
                      variant="outline"
                      onClick={() => setReplyDraft("")}
                    >
                      Tozalash
                    </KumiButton>
                  </div>
                </div>

                {selectedMessage.reply && (
                  <div className="rounded-2xl bg-kumi-green/10 border border-kumi-green/30 p-3">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-kumi-green-dark">
                      Yuborilgan javob
                    </p>
                    <p className="mt-1 text-sm font-semibold text-kumi-text whitespace-pre-wrap">
                      {selectedMessage.reply}
                    </p>
                    {selectedMessage.repliedAt && (
                      <p className="mt-1 text-[11px] font-bold text-kumi-muted">
                        {new Date(selectedMessage.repliedAt).toLocaleString(
                          "en-US",
                        )}
                      </p>
                    )}
                  </div>
                )}

                <p className="mt-2 text-[11px] font-bold text-kumi-muted">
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
