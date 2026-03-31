"use client";

import { useEffect, useRef, useState, ChangeEvent } from "react";
import {
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  BookOpen,
  FlaskConical,
  Users,
  ShieldAlert,
  GraduationCap,
  LogOut,
  Sparkles,
  RefreshCw,
  Save,
  Crown,
} from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { DifficultyBadge, KumiBadge } from "@/components/ui/KumiBadge";
import { TestForm } from "@/components/admin/TestForm";
import { LessonForm } from "@/components/admin/LessonForm";
import { useAuth } from "@/components/providers/AuthProvider";
import { useRouter } from "next/navigation";
import { LESSONS } from "@/lib/lessons";

interface LessonWordSummary {
  english: string;
  uzbek: string;
}

interface LessonQuestionSummary {
  prompt: string;
  options: string[];
  answer: string;
}

interface TestSummary {
  _id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  isPublished: boolean;
  questions: unknown[];
  createdAt: string;
}

interface LessonSummary {
  _id?: string;
  day: number;
  title: string;
  emoji: string;
  goal?: string;
  category: string;
  group: string;
  isPublished: boolean;
  words: LessonWordSummary[];
  practice: LessonQuestionSummary[];
  readingPassage?: string;
  readingQuestions?: LessonQuestionSummary[];
  grammarTitle?: string;
  grammarRule?: string;
  grammarExamples?: string[];
  grammarExercises?: LessonQuestionSummary[];
}

interface UserSummary {
  _id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  xp: number;
  level: number;
  streak: number;
  createdAt: string;
}

type Tab = "tests" | "lessons" | "users" | "event" | "shop";
type TestView = "list" | "create" | "edit";
type LessonView = "list" | "create" | "edit";

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const formatDateInput = (
    value?: string | Date | null,
    withTime: boolean = false,
  ) => {
    if (!value) return "";
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const pad = (n: number) => String(n).padStart(2, "0");
    const yyyy = date.getFullYear();
    const mm = pad(date.getMonth() + 1);
    const dd = pad(date.getDate());
    if (!withTime) return `${yyyy}-${mm}-${dd}`;
    const hh = pad(date.getHours());
    const min = pad(date.getMinutes());
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  };

  const [activeTab, setActiveTab] = useState<Tab>("tests");
  const [loggingOut, setLoggingOut] = useState(false);

  // ── Seasonal event state ─────────────────────────────────────────
  type EventConfig = {
    eventId: string;
    title: string;
    mission: string;
    rewardXp: number;
    rewardCoins: number;
    startsAt?: string;
    endsAt: string;
    requirements: { weeklySessions: number; minAverageScore: number };
    isActive: boolean;
  };
  const [eventClaimCount, setEventClaimCount] = useState(0);
  const [eventLoading, setEventLoading] = useState(false);
  const [eventSaving, setEventSaving] = useState(false);
  const [eventResetting, setEventResetting] = useState(false);
  const [eventDeleting, setEventDeleting] = useState(false);
  const [eventCreating, setEventCreating] = useState(false);
  const [eventMsg, setEventMsg] = useState<string | null>(null);
  const [eventForm, setEventForm] = useState<EventConfig | null>(null);
  const [shopLoading, setShopLoading] = useState(false);
  const [shopSaving, setShopSaving] = useState(false);
  const [shopMsg, setShopMsg] = useState<string | null>(null);
  const [shopItems, setShopItems] = useState<
    { id: string; name: string; price: number; rarity: string }[]
  >([]);
  const [shopPromo, setShopPromo] = useState<{
    featuredId: string;
    discountPercent: number;
    endsAt: string;
    isActive: boolean;
  } | null>(null);
  const [newEventForm, setNewEventForm] = useState({
    eventId: "",
    title: "",
    mission: "",
    rewardXp: 120,
    rewardCoins: 100,
    weeklySessions: 3,
    minAverageScore: 60,
    startsAt: "",
    endsAt: "",
  });

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/login");
    }
  };

  // ── Tests state ────────────────────────────────────────────────────
  const [tests, setTests] = useState<TestSummary[]>([]);
  const [testsLoading, setTestsLoading] = useState(true);
  const [testView, setTestView] = useState<TestView>("list");
  const [editingTest, setEditingTest] = useState<TestSummary | null>(null);
  const [deletingTest, setDeletingTest] = useState<string | null>(null);
  const [importingTests, setImportingTests] = useState(false);
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // ── Lessons state ──────────────────────────────────────────────────
  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  const [lessonsLoading, setLessonsLoading] = useState(true);
  const [lessonView, setLessonView] = useState<LessonView>("list");
  const [editingLesson, setEditingLesson] = useState<LessonSummary | null>(
    null,
  );
  const [deletingLesson, setDeletingLesson] = useState<string | null>(null);

  // ── Users state ────────────────────────────────────────────────────
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [deletingUser, setDeletingUser] = useState<string | null>(null);
  const [togglingRole, setTogglingRole] = useState<string | null>(null);

  const makeEditableFromStatic = (
    lesson: (typeof LESSONS)[number],
  ): LessonSummary => ({
    day: lesson.day,
    title: lesson.title,
    emoji: lesson.emoji,
    goal: lesson.goal,
    category: lesson.category,
    group: lesson.group,
    isPublished: true,
    words: lesson.words,
    readingPassage: lesson.reading.passage,
    readingQuestions: lesson.reading.questions,
    grammarTitle: lesson.grammar.title,
    grammarRule: lesson.grammar.rule,
    grammarExamples: lesson.grammar.examples,
    grammarExercises: lesson.grammar.exercises,
    practice: lesson.practice,
  });

  const loadTests = async () => {
    setTestsLoading(true);
    try {
      const response = await fetch("/api/admin/tests");
      if (!response.ok) {
        setTests([]);
        return;
      }
      const contentType = response.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        setTests([]);
        return;
      }
      const json = await response.json();
      setTests(json.data?.tests ?? []);
    } catch {
      setTests([]);
    } finally {
      setTestsLoading(false);
    }
  };

  const handleImportTests = async (file: File) => {
    setImportError(null);
    setImportMessage(null);
    setImportingTests(true);

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);

      const testsPayload = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.tests)
          ? parsed.tests
          : [parsed];

      if (testsPayload.length === 0) {
        throw new Error("JSON bo'sh yoki noto'g'ri format");
      }

      const res = await fetch("/api/admin/tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tests: testsPayload }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message ?? "JSON importda xatolik");
      }

      setImportMessage(`Import qilindi: ${testsPayload.length} ta test`);
      await loadTests();
    } catch (err: unknown) {
      setImportError(
        err instanceof Error ? err.message : "JSON importda xatolik",
      );
    } finally {
      setImportingTests(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImportTests(file);
    }
    // Allow selecting the same file again later
    e.target.value = "";
  };

  const loadLessons = async () => {
    setLessonsLoading(true);
    try {
      const res = await fetch("/api/admin/lessons");
      if (!res.ok) {
        setLessons([]);
        return;
      }
      const json = await res.json();
      setLessons(json.data?.lessons ?? []);
    } catch {
      setLessons([]);
    } finally {
      setLessonsLoading(false);
    }
  };

  const loadUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await fetch("/api/admin/users");
      if (!res.ok) {
        setUsers([]);
        return;
      }
      const json = await res.json();
      setUsers(json.data?.users ?? []);
    } catch {
      setUsers([]);
    } finally {
      setUsersLoading(false);
    }
  };

  const loadEvent = async () => {
    setEventLoading(true);
    setEventMsg(null);
    try {
      const res = await fetch("/api/admin/seasonal-event");
      const json = await res.json();
      if (!res.ok) {
        setEventForm(null);
        setEventClaimCount(0);
        setEventMsg(json.message ?? "Event yuklanmadi");
        return;
      }
      const e = json.data.event;
      setEventForm({
        ...e,
        startsAt: formatDateInput(e.startsAt, false),
        endsAt: formatDateInput(e.endsAt, true),
      });
      setEventClaimCount(json.data.claimCount ?? 0);
    } catch {
      setEventMsg("Network error");
    } finally {
      setEventLoading(false);
    }
  };

  const loadShopPromo = async () => {
    setShopLoading(true);
    setShopMsg(null);
    try {
      const res = await fetch("/api/admin/avatar-shop");
      const json = await res.json();
      if (!res.ok) {
        setShopMsg(json.message ?? "Shop yuklanmadi");
        return;
      }
      setShopItems(json.data.items ?? []);
      const promo = json.data.promo;
      if (promo) {
        setShopPromo({
          featuredId: promo.featuredId,
          discountPercent: Number(promo.discountPercent ?? 0),
          endsAt: promo.endsAt ?? "",
          isActive: Boolean(promo.isActive),
        });
      } else {
        const first = json.data.items?.[0]?.id ?? "";
        setShopPromo({
          featuredId: first,
          discountPercent: 0,
          endsAt: "",
          isActive: false,
        });
      }
    } catch {
      setShopMsg("Network error");
    } finally {
      setShopLoading(false);
    }
  };

  const handleSaveShopPromo = async () => {
    if (!shopPromo) return;
    setShopSaving(true);
    setShopMsg(null);
    try {
      const res = await fetch("/api/admin/avatar-shop", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          featuredId: shopPromo.featuredId,
          discountPercent: shopPromo.discountPercent,
          endsAt: shopPromo.endsAt,
          isActive: shopPromo.isActive,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setShopMsg(json.message ?? "Saqlashda xatolik");
        return;
      }
      setShopMsg("✅ Shop promo saqlandi");
      await loadShopPromo();
    } catch {
      setShopMsg("Network error");
    } finally {
      setShopSaving(false);
    }
  };

  const handleSaveEvent = async () => {
    if (!eventForm) return;
    setEventSaving(true);
    setEventMsg(null);
    try {
      const res = await fetch("/api/admin/seasonal-event", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: eventForm.title,
          mission: eventForm.mission,
          rewardXp: eventForm.rewardXp,
          rewardCoins: eventForm.rewardCoins,
          startsAt: eventForm.startsAt,
          endsAt: eventForm.endsAt,
          weeklySessions: eventForm.requirements.weeklySessions,
          minAverageScore: eventForm.requirements.minAverageScore,
          isActive: eventForm.isActive,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setEventMsg(json.message ?? "Saqlashda xatolik");
        return;
      }
      setEventMsg("✅ Event saqlandi");
      await loadEvent();
    } catch {
      setEventMsg("Network error");
    } finally {
      setEventSaving(false);
    }
  };

  const handleResetClaims = async () => {
    if (
      !confirm(
        "Hamma foydalanuvchilar uchun ushbu event claim holatini reset qilasizmi?",
      )
    ) {
      return;
    }
    setEventResetting(true);
    setEventMsg(null);
    try {
      const res = await fetch("/api/admin/seasonal-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset_claims" }),
      });
      const json = await res.json();
      if (!res.ok) {
        setEventMsg(json.message ?? "Reset xatoligi");
        return;
      }
      setEventMsg("✅ Claimlar reset qilindi");
      await loadEvent();
    } catch {
      setEventMsg("Network error");
    } finally {
      setEventResetting(false);
    }
  };

  const handleDeleteEvent = async () => {
    if (
      !confirm(
        "Joriy seasonal event o'chiriladi (faolsizlanadi). Davom etasizmi?",
      )
    ) {
      return;
    }
    setEventDeleting(true);
    setEventMsg(null);
    try {
      const res = await fetch("/api/admin/seasonal-event", {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) {
        setEventMsg(json.message ?? "Event o'chirilmadi");
        return;
      }
      setEventForm(null);
      setEventClaimCount(0);
      setEventMsg("Event o'chirildi");
    } catch {
      setEventMsg("Network error");
    } finally {
      setEventDeleting(false);
    }
  };

  const handleCreateNewEvent = async () => {
    if (
      !newEventForm.eventId.trim() ||
      !newEventForm.title.trim() ||
      !newEventForm.mission.trim() ||
      !newEventForm.startsAt ||
      !newEventForm.endsAt
    ) {
      setEventMsg(
        "Event ID, sarlavha, missiya, boshlanish va tugash sanasi majburiy",
      );
      return;
    }
    if (
      !confirm(
        "Yangi event yaratiladi va oldingi event nofaol bo'ladi. Davom etasizmi?",
      )
    ) {
      return;
    }

    setEventCreating(true);
    setEventMsg(null);
    try {
      const res = await fetch("/api/admin/seasonal-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "new_event",
          eventId: newEventForm.eventId.trim(),
          title: newEventForm.title.trim(),
          mission: newEventForm.mission.trim(),
          rewardXp: Number(newEventForm.rewardXp),
          rewardCoins: Number(newEventForm.rewardCoins),
          weeklySessions: Number(newEventForm.weeklySessions),
          minAverageScore: Number(newEventForm.minAverageScore),
          startsAt: newEventForm.startsAt,
          endsAt: newEventForm.endsAt,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setEventMsg(json.message ?? "Yangi event yaratishda xatolik");
        return;
      }

      setEventMsg("✅ Yangi event yaratildi");
      setNewEventForm((prev) => ({
        ...prev,
        eventId: "",
        title: "",
        mission: "",
      }));
      await loadEvent();
    } catch {
      setEventMsg("Network error");
    } finally {
      setEventCreating(false);
    }
  };

  useEffect(() => {
    if (!authLoading && user?.role !== "admin") router.push("/dashboard");
    if (!authLoading && user?.role === "admin") {
      loadTests();
      loadLessons();
      loadUsers();
      loadEvent();
      loadShopPromo();
    }
  }, [user, authLoading, router]);

  const handleDeleteTest = async (id: string) => {
    if (!confirm("Delete this test? This cannot be undone.")) return;
    setDeletingTest(id);
    await fetch(`/api/admin/tests/${id}`, { method: "DELETE" });
    setDeletingTest(null);
    loadTests();
  };

  const handleTogglePublishTest = async (test: TestSummary) => {
    await fetch(`/api/admin/tests/${test._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !test.isPublished }),
    });
    loadTests();
  };

  const handleDeleteLesson = async (id: string) => {
    if (!confirm("Bu darsni o'chirasizmi? Bu amalni ortga qaytarib bo'lmaydi."))
      return;
    setDeletingLesson(id);
    await fetch(`/api/admin/lessons/${id}`, { method: "DELETE" });
    setDeletingLesson(null);
    loadLessons();
  };

  const handleTogglePublishLesson = async (lesson: LessonSummary) => {
    await fetch(`/api/admin/lessons/${lesson._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !lesson.isPublished }),
    });
    loadLessons();
  };

  const handleDeleteUser = async (id: string) => {
    if (
      !confirm(
        "Bu foydalanuvchini o'chirasizmi? Bu amalni ortga qaytarib bo'lmaydi.",
      )
    )
      return;
    setDeletingUser(id);
    await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    setDeletingUser(null);
    loadUsers();
  };

  const handleToggleRole = async (u: UserSummary) => {
    setTogglingRole(u._id);
    const newRole = u.role === "admin" ? "student" : "admin";
    await fetch(`/api/admin/users/${u._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: newRole }),
    });
    setTogglingRole(null);
    loadUsers();
  };

  if (authLoading || (user && user.role !== "admin")) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-kumi-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // ── LESSON FORM VIEW ──────────────────────────────────────────────
  if (
    activeTab === "lessons" &&
    (lessonView === "create" || lessonView === "edit")
  ) {
    return (
      <div className="space-y-6 animate-slide-up">
        <h1 className="text-3xl font-black text-kumi-text">
          {lessonView === "create"
            ? "✏️ Yangi dars yaratish"
            : "✏️ Darsni tahrirlash"}
        </h1>
        <LessonForm
          initial={lessonView === "edit" ? (editingLesson as any) : undefined}
          onSaved={() => {
            setLessonView("list");
            loadLessons();
          }}
          onCancel={() => setLessonView("list")}
        />
      </div>
    );
  }

  // ── TEST FORM VIEW ────────────────────────────────────────────────
  if (activeTab === "tests" && (testView === "create" || testView === "edit")) {
    return (
      <div className="space-y-6 animate-slide-up">
        <h1 className="text-3xl font-black text-kumi-text">
          {testView === "create" ? "✏️ Create New Test" : "✏️ Edit Test"}
        </h1>
        <TestForm
          initial={testView === "edit" ? (editingTest as any) : undefined}
          onSaved={() => {
            setTestView("list");
            loadTests();
          }}
          onCancel={() => setTestView("list")}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-black text-kumi-text flex items-center gap-3">
            <ShieldCheck className="w-9 h-9 text-kumi-coral" />
            Admin Panel
          </h1>
          <p className="text-kumi-muted font-semibold mt-1">
            Testlar, darslar va foydalanuvchilarni boshqarish
          </p>
        </div>
        <div className="flex items-center gap-2">
          {activeTab === "tests" ? (
            <KumiButton
              variant="success"
              size="md"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => {
                setEditingTest(null);
                setTestView("create");
              }}
            >
              New Test
            </KumiButton>
          ) : activeTab === "lessons" ? (
            <KumiButton
              variant="success"
              size="md"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => {
                setEditingLesson(null);
                setLessonView("create");
              }}
            >
              Yangi dars
            </KumiButton>
          ) : null}
          <KumiButton
            variant="ghost"
            size="md"
            icon={<LogOut className="w-4 h-4" />}
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? "Chiqilmoqda..." : "Chiqish"}
          </KumiButton>
        </div>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveTab("tests")}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-extrabold transition-all ${
            activeTab === "tests"
              ? "bg-kumi-coral text-white shadow-sm"
              : "bg-black/5 text-kumi-muted hover:bg-black/10"
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          Testlar
        </button>
        <button
          onClick={() => setActiveTab("lessons")}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-extrabold transition-all ${
            activeTab === "lessons"
              ? "bg-kumi-blue text-white shadow-sm"
              : "bg-black/5 text-kumi-muted hover:bg-black/10"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Darslar
        </button>
        <button
          onClick={() => setActiveTab("users")}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-extrabold transition-all ${
            activeTab === "users"
              ? "bg-kumi-green text-white shadow-sm"
              : "bg-black/5 text-kumi-muted hover:bg-black/10"
          }`}
        >
          <Users className="w-4 h-4" />
          Foydalanuvchilar
        </button>
        <button
          onClick={() => setActiveTab("event")}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-extrabold transition-all ${
            activeTab === "event"
              ? "bg-kumi-purple text-white shadow-sm"
              : "bg-black/5 text-kumi-muted hover:bg-black/10"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Season Event
        </button>
        <button
          onClick={() => setActiveTab("shop")}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-extrabold transition-all ${
            activeTab === "shop"
              ? "bg-kumi-yellow text-kumi-text shadow-sm"
              : "bg-black/5 text-kumi-muted hover:bg-black/10"
          }`}
        >
          <Crown className="w-4 h-4" />
          Avatar Shop
        </button>
      </div>

      {/* ── TESTS TAB ───────────────────────────────────────────────────── */}
      {activeTab === "tests" && (
        <>
          <KumiCard padding="md" className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-lg font-black text-kumi-text flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  JSON import
                </p>
                <p className="text-sm font-semibold text-kumi-muted">
                  JSON fayl orqali bitta yoki bir nechta testni yuklang.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  accept="application/json"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <KumiButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  icon={<Save className="w-4 h-4" />}
                  onClick={() => fileInputRef.current?.click()}
                  disabled={importingTests}
                >
                  {importingTests ? "Yuklanmoqda..." : "JSON yuklash"}
                </KumiButton>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
              <div className="bg-black/5 rounded-xl p-3 font-mono text-xs text-kumi-text">
                <p className="font-black mb-1 text-sm">Namuna</p>
                <pre className="whitespace-pre-wrap leading-snug">
                  {`{
  "tests": [
    {
      "title": "Sample vocab test",
      "description": "Animals",
      "difficulty": "easy",
      "category": "Vocabulary",
      "timeLimit": 300,
      "isPublished": true,
      "questions": [
        {
          "type": "multiple_choice",
          "question": "Dog so'zi qanday?",
          "options": ["It", "Mushuk", "Qush"],
          "answer": "It",
          "points": 10
        }
      ]
    }
  ]
}`}
                </pre>
              </div>
              <div className="space-y-2 text-sm font-semibold">
                <p className="text-kumi-text">Format qoidalari:</p>
                <ul className="list-disc list-inside space-y-1 text-kumi-muted">
                  <li>JSON faylda bir test yoki tests massivini yuboring.</li>
                  <li>
                    Har bir savolda kamida 2 ta variant va to'g'ri javob
                    bo'lishi kerak.
                  </li>
                  <li>
                    Rasmli savol uchun <code>type: "picture_matching"</code> va{" "}
                    <code>imageUrl</code> kiriting.
                  </li>
                </ul>
                {importMessage && (
                  <p className="text-kumi-green-dark text-sm font-black">
                    {importMessage}
                  </p>
                )}
                {importError && (
                  <p className="text-kumi-coral text-sm font-black">
                    {importError}
                  </p>
                )}
              </div>
            </div>
          </KumiCard>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <KumiCard variant="blue" bordered className="text-center">
              <p className="text-3xl font-black text-white">{tests.length}</p>
              <p className="text-xs font-bold text-white/80 mt-1">
                Total Tests
              </p>
            </KumiCard>
            <KumiCard variant="green" bordered className="text-center">
              <p className="text-3xl font-black text-kumi-text">
                {tests.filter((t) => t.isPublished).length}
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">
                Published
              </p>
            </KumiCard>
            <KumiCard variant="yellow" bordered className="text-center">
              <p className="text-3xl font-black text-kumi-text">
                {tests.filter((t) => !t.isPublished).length}
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">Drafts</p>
            </KumiCard>
            <KumiCard variant="coral" bordered className="text-center">
              <p className="text-3xl font-black text-white">
                {tests.reduce((s, t) => s + t.questions.length, 0)}
              </p>
              <p className="text-xs font-bold text-white/80 mt-1">Questions</p>
            </KumiCard>
          </div>

          {testsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 rounded-2xl bg-black/5 animate-pulse"
                />
              ))}
            </div>
          ) : tests.length === 0 ? (
            <KumiCard variant="yellow" bordered className="text-center py-12">
              <p className="text-4xl mb-2">📝</p>
              <KumiCardTitle>Hali test yo'q</KumiCardTitle>
              <p className="text-kumi-muted font-semibold mt-1 mb-4">
                Birinchi testingizni yarating!
              </p>
              <KumiButton
                icon={<Plus className="w-4 h-4" />}
                onClick={() => setTestView("create")}
              >
                Test yaratish
              </KumiButton>
            </KumiCard>
          ) : (
            <div className="space-y-3">
              {tests.map((test) => (
                <KumiCard key={test._id} padding="sm">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-extrabold text-kumi-text truncate">
                          {test.title}
                        </p>
                        {!test.isPublished && (
                          <span className="text-xs font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-lg">
                            Draft
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <DifficultyBadge difficulty={test.difficulty} />
                        <KumiBadge
                          label={test.category}
                          variant="blue"
                          size="sm"
                        />
                        <span className="text-xs text-kumi-muted font-bold">
                          {test.questions.length} questions
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleTogglePublishTest(test)}
                        title={test.isPublished ? "Unpublish" : "Publish"}
                        className="p-2 rounded-xl hover:bg-black/5 transition-colors"
                      >
                        {test.isPublished ? (
                          <Eye className="w-4 h-4 text-kumi-green-dark" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-kumi-muted" />
                        )}
                      </button>
                      <button
                        onClick={() => {
                          setEditingTest(test);
                          setTestView("edit");
                        }}
                        className="p-2 rounded-xl hover:bg-kumi-blue/10 transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4 text-kumi-blue-dark" />
                      </button>
                      <button
                        onClick={() => handleDeleteTest(test._id)}
                        disabled={deletingTest === test._id}
                        className="p-2 rounded-xl hover:bg-kumi-coral/10 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-kumi-coral" />
                      </button>
                    </div>
                  </div>
                </KumiCard>
              ))}
            </div>
          )}
        </>
      )}

      {/* ── LESSONS TAB ─────────────────────────────────────────────────── */}
      {activeTab === "lessons" && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <KumiCard variant="blue" bordered className="text-center">
              <p className="text-3xl font-black text-white">
                {LESSONS.length + lessons.length}
              </p>
              <p className="text-xs font-bold text-white/80 mt-1">Jami dars</p>
            </KumiCard>
            <KumiCard variant="green" bordered className="text-center">
              <p className="text-3xl font-black text-kumi-text">
                {LESSONS.length}
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">
                Tizim darslari
              </p>
            </KumiCard>
            <KumiCard variant="yellow" bordered className="text-center">
              <p className="text-3xl font-black text-kumi-text">
                {lessons.length}
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">
                Qo'shilgan
              </p>
            </KumiCard>
          </div>

          {/* System (static) lessons */}
          <div>
            <p className="text-sm font-extrabold text-kumi-muted uppercase tracking-widest mb-3">
              Tizim darslari ({LESSONS.length} ta)
            </p>
            <div className="space-y-2">
              {LESSONS.map((lesson) => (
                <KumiCard key={lesson.id} padding="sm">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xl">{lesson.emoji}</span>
                        <p className="font-extrabold text-kumi-text truncate">
                          {lesson.title}
                        </p>
                        <span className="text-xs font-bold bg-kumi-blue/10 text-kumi-blue-dark px-2 py-0.5 rounded-lg">
                          Tizim
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <KumiBadge
                          label={`Kun ${lesson.day}`}
                          variant="blue"
                          size="sm"
                        />
                        <KumiBadge
                          label={lesson.category}
                          variant="green"
                          size="sm"
                        />
                        <KumiBadge
                          label={lesson.group}
                          variant="yellow"
                          size="sm"
                        />
                        <span className="text-xs text-kumi-muted font-bold">
                          {lesson.words.length} so'z · {lesson.practice.length}{" "}
                          savol
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => {
                          setEditingLesson(makeEditableFromStatic(lesson));
                          setLessonView("edit");
                        }}
                        className="p-2 rounded-xl hover:bg-kumi-blue/10 transition-colors"
                        title="Tahrirlash"
                      >
                        <Pencil className="w-4 h-4 text-kumi-blue-dark" />
                      </button>
                    </div>
                  </div>
                </KumiCard>
              ))}
            </div>
          </div>

          {/* DB (custom) lessons */}
          {lessonsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 rounded-2xl bg-black/5 animate-pulse"
                />
              ))}
            </div>
          ) : lessons.length > 0 ? (
            <div>
              <p className="text-sm font-extrabold text-kumi-muted uppercase tracking-widest mb-3">
                Qo'shilgan darslar ({lessons.length} ta)
              </p>
              <div className="space-y-2">
                {lessons.map((lesson) => (
                  <KumiCard key={lesson._id} padding="sm">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xl">{lesson.emoji}</span>
                          <p className="font-extrabold text-kumi-text truncate">
                            {lesson.title}
                          </p>
                          {!lesson.isPublished && (
                            <span className="text-xs font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-lg">
                              Draft
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <KumiBadge
                            label={`Kun ${lesson.day}`}
                            variant="blue"
                            size="sm"
                          />
                          <KumiBadge
                            label={lesson.category}
                            variant="green"
                            size="sm"
                          />
                          <span className="text-xs text-kumi-muted font-bold">
                            {(lesson.words as unknown[]).length} so'z ·{" "}
                            {(lesson.practice as unknown[]).length} savol
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => handleTogglePublishLesson(lesson)}
                          title={lesson.isPublished ? "Unpublish" : "Publish"}
                          className="p-2 rounded-xl hover:bg-black/5 transition-colors"
                        >
                          {lesson.isPublished ? (
                            <Eye className="w-4 h-4 text-kumi-green-dark" />
                          ) : (
                            <EyeOff className="w-4 h-4 text-kumi-muted" />
                          )}
                        </button>
                        <button
                          onClick={() => {
                            setEditingLesson(lesson);
                            setLessonView("edit");
                          }}
                          className="p-2 rounded-xl hover:bg-kumi-blue/10 transition-colors"
                          title="Tahrirlash"
                        >
                          <Pencil className="w-4 h-4 text-kumi-blue-dark" />
                        </button>
                        <button
                          onClick={() => {
                            if (!lesson._id) return;
                            handleDeleteLesson(lesson._id);
                          }}
                          disabled={
                            !lesson._id || deletingLesson === lesson._id
                          }
                          className="p-2 rounded-xl hover:bg-kumi-coral/10 transition-colors"
                          title="O'chirish"
                        >
                          <Trash2 className="w-4 h-4 text-kumi-coral" />
                        </button>
                      </div>
                    </div>
                  </KumiCard>
                ))}
              </div>
            </div>
          ) : null}
        </>
      )}
      {/* ── USERS TAB ──────────────────────────────────────────────────── */}
      {activeTab === "users" && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <KumiCard variant="blue" bordered className="text-center">
              <p className="text-3xl font-black text-white">{users.length}</p>
              <p className="text-xs font-bold text-white/80 mt-1">Jami</p>
            </KumiCard>
            <KumiCard variant="green" bordered className="text-center">
              <p className="text-3xl font-black text-kumi-text">
                {users.filter((u) => u.role === "student").length}
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">
                O'quvchilar
              </p>
            </KumiCard>
            <KumiCard variant="coral" bordered className="text-center">
              <p className="text-3xl font-black text-white">
                {users.filter((u) => u.role === "admin").length}
              </p>
              <p className="text-xs font-bold text-white/80 mt-1">Adminlar</p>
            </KumiCard>
            <KumiCard variant="yellow" bordered className="text-center">
              <p className="text-3xl font-black text-kumi-text">
                {users.length > 0
                  ? Math.round(
                      users.reduce((s, u) => s + u.xp, 0) / users.length,
                    )
                  : 0}
              </p>
              <p className="text-xs font-bold text-kumi-muted mt-1">O'rt XP</p>
            </KumiCard>
          </div>

          {usersLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 rounded-2xl bg-black/5 animate-pulse"
                />
              ))}
            </div>
          ) : users.length === 0 ? (
            <KumiCard bordered className="text-center py-10">
              <p className="text-4xl mb-2">👤</p>
              <KumiCardTitle>Foydalanuvchilar yo'q</KumiCardTitle>
            </KumiCard>
          ) : (
            <div className="space-y-2">
              {users.map((u) => (
                <KumiCard key={u._id} padding="sm">
                  <div className="flex items-center gap-3 flex-wrap">
                    {/* Avatar placeholder */}
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-kumi-blue/30 to-kumi-green/30 flex items-center justify-center shrink-0">
                      <span className="text-sm font-black text-kumi-text">
                        {u.name.charAt(0).toUpperCase()}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-extrabold text-kumi-text truncate">
                          {u.name}
                        </p>
                        {u.role === "admin" ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold bg-kumi-coral/15 text-kumi-coral px-2 py-0.5 rounded-full">
                            <ShieldAlert className="w-3 h-3" /> Admin
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold bg-kumi-blue/10 text-kumi-blue-dark px-2 py-0.5 rounded-full">
                            <GraduationCap className="w-3 h-3" /> O'quvchi
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                        <span className="text-xs font-semibold text-kumi-muted">
                          {u.email}
                        </span>
                        <span className="text-xs font-bold text-kumi-yellow-dark">
                          💫 {u.xp} XP
                        </span>
                        <span className="text-xs font-bold text-kumi-blue-dark">
                          Daraja {u.level}
                        </span>
                        <span className="text-xs font-bold text-kumi-coral">
                          🔥 {u.streak}
                        </span>
                        <span className="text-xs text-kumi-muted">
                          {new Date(u.createdAt).toLocaleDateString("uz-UZ")}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleToggleRole(u)}
                        disabled={togglingRole === u._id}
                        title={
                          u.role === "admin"
                            ? "O'quvchiga o'tkazish"
                            : "Adminga o'tkazish"
                        }
                        className="p-2 rounded-xl hover:bg-kumi-yellow/15 transition-colors disabled:opacity-40"
                      >
                        {u.role === "admin" ? (
                          <GraduationCap className="w-4 h-4 text-kumi-yellow-dark" />
                        ) : (
                          <ShieldAlert className="w-4 h-4 text-kumi-coral" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u._id)}
                        disabled={deletingUser === u._id}
                        title="O'chirish"
                        className="p-2 rounded-xl hover:bg-kumi-coral/10 transition-colors disabled:opacity-40"
                      >
                        <Trash2 className="w-4 h-4 text-kumi-coral" />
                      </button>
                    </div>
                  </div>
                </KumiCard>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === "event" && (
        <>
          {eventLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 rounded-2xl bg-black/5 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {!eventForm && (
                <KumiCard bordered className="space-y-2">
                  <p className="font-bold text-kumi-muted">
                    {eventMsg ?? "Active event not found"}
                  </p>
                  <p className="text-sm text-kumi-muted">
                    Quyidan yangi event yarating — event avtomatik 07:00 da
                    boshlanadi.
                  </p>
                </KumiCard>
              )}
              {eventForm && (
                <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <KumiCard variant="blue" bordered className="text-center">
                  <p className="text-3xl font-black text-white">
                    {eventClaimCount}
                  </p>
                  <p className="text-xs font-bold text-white/80 mt-1">
                    Claim qilganlar
                  </p>
                </KumiCard>
                <KumiCard variant="yellow" bordered className="text-center">
                  <p className="text-3xl font-black text-kumi-text">
                    {eventForm.rewardXp}
                  </p>
                  <p className="text-xs font-bold text-kumi-muted mt-1">
                    XP mukofot
                  </p>
                </KumiCard>
                <KumiCard variant="green" bordered className="text-center">
                  <p className="text-3xl font-black text-kumi-text">
                    {eventForm.rewardCoins}
                  </p>
                  <p className="text-xs font-bold text-kumi-muted mt-1">
                    Coin mukofot
                  </p>
                </KumiCard>
              </div>

              <KumiCard bordered className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <KumiCardTitle className="inline-flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-kumi-purple" />
                    Joriy seasonal event
                  </KumiCardTitle>
                  <div className="flex items-center gap-2">
                    <KumiButton
                      variant="danger"
                      size="sm"
                      icon={<RefreshCw className="w-4 h-4" />}
                      loading={eventResetting}
                      onClick={handleResetClaims}
                    >
                      Reset Claims
                    </KumiButton>
                    <KumiButton
                      variant="danger"
                      size="sm"
                      icon={<Trash2 className="w-4 h-4" />}
                      loading={eventDeleting}
                      onClick={handleDeleteEvent}
                    >
                      Eventni o'chirish
                    </KumiButton>
                    <KumiButton
                      variant="success"
                      size="sm"
                      icon={<Save className="w-4 h-4" />}
                      loading={eventSaving}
                      onClick={handleSaveEvent}
                    >
                      Saqlash
                    </KumiButton>
                  </div>
                </div>
                <p className="text-sm font-semibold text-kumi-muted">
                  Bu yerda joriy event ma'lumotlarini tahrirlaysiz. "Reset
                  Claims" hamma foydalanuvchilarning event claim holatini
                  tiklaydi. "Eventni o'chirish" esa eventni faolsizlantiradi.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Event sarlavhasi
                    </label>
                    <input
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-purple outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={eventForm.title}
                      onChange={(e) =>
                        setEventForm({ ...eventForm, title: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Event ID
                    </label>
                    <input
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 bg-black/5 font-semibold text-kumi-muted text-sm"
                      value={eventForm.eventId}
                      readOnly
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                    Missiya (foydalanuvchiga ko'rinadi)
                  </label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-purple outline-none font-semibold text-kumi-text bg-kumi-bg text-sm resize-none"
                    value={eventForm.mission}
                    onChange={(e) =>
                      setEventForm({ ...eventForm, mission: e.target.value })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      XP mukofot
                    </label>
                    <input
                      type="number"
                      min={0}
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-purple outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={eventForm.rewardXp}
                      onChange={(e) =>
                        setEventForm({
                          ...eventForm,
                          rewardXp: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Coin mukofot
                    </label>
                    <input
                      type="number"
                      min={0}
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-purple outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={eventForm.rewardCoins}
                      onChange={(e) =>
                        setEventForm({
                          ...eventForm,
                          rewardCoins: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Haftalik testlar soni
                    </label>
                    <input
                      type="number"
                      min={1}
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-purple outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={eventForm.requirements.weeklySessions}
                      onChange={(e) =>
                        setEventForm({
                          ...eventForm,
                          requirements: {
                            ...eventForm.requirements,
                            weeklySessions: Number(e.target.value),
                          },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Minimum o'rtacha %
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-purple outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={eventForm.requirements.minAverageScore}
                      onChange={(e) =>
                        setEventForm({
                          ...eventForm,
                          requirements: {
                            ...eventForm.requirements,
                            minAverageScore: Number(e.target.value),
                          },
                        })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                    Boshlanish sanasi (soat 07:00 da start bo'ladi)
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-purple outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                    value={eventForm.startsAt ?? ""}
                    onChange={(e) =>
                      setEventForm({ ...eventForm, startsAt: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                    Tugash vaqti
                  </label>
                    <input
                      type="datetime-local"
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-purple outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={eventForm.endsAt ?? ""}
                      onChange={(e) =>
                        setEventForm({ ...eventForm, endsAt: e.target.value })
                      }
                    />
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-kumi-muted">
                    Event holati:
                  </span>
                  <button
                    onClick={() =>
                      setEventForm({
                        ...eventForm,
                        isActive: !eventForm.isActive,
                      })
                    }
                    className={`px-4 py-1.5 rounded-2xl text-sm font-extrabold border-2 transition-all ${
                      eventForm.isActive
                        ? "bg-kumi-green/20 border-kumi-green text-kumi-green-dark"
                        : "bg-black/5 border-black/15 text-kumi-muted"
                    }`}
                  >
                    {eventForm.isActive ? "✅ Aktiv" : "⏸ Nofaol"}
                  </button>
                </div>

                {eventMsg && (
                  <p className="text-sm font-bold text-kumi-muted">
                    {eventMsg}
                  </p>
                )}
              </KumiCard>
                </>
              )}

              <KumiCard bordered className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <KumiCardTitle className="inline-flex items-center gap-2">
                    <Plus className="w-5 h-5 text-kumi-green" />
                    Yangi seasonal event yaratish
                  </KumiCardTitle>
                  <KumiButton
                    variant="primary"
                    size="sm"
                    icon={<Sparkles className="w-4 h-4" />}
                    loading={eventCreating}
                    onClick={handleCreateNewEvent}
                  >
                    Yangi Event
                  </KumiButton>
                </div>
                <p className="text-sm font-semibold text-kumi-muted">
                  Yangi event yaratganda eski event avtomatik nofaol bo'ladi.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Event ID
                    </label>
                    <input
                      placeholder="spring-2026"
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-green outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={newEventForm.eventId}
                      onChange={(e) =>
                        setNewEventForm({
                          ...newEventForm,
                          eventId: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Event sarlavhasi
                    </label>
                    <input
                      placeholder="Bahor challenge"
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-green outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={newEventForm.title}
                      onChange={(e) =>
                        setNewEventForm({
                          ...newEventForm,
                          title: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                    Missiya (foydalanuvchiga ko'rinadi)
                  </label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-green outline-none font-semibold text-kumi-text bg-kumi-bg text-sm resize-none"
                    value={newEventForm.mission}
                    onChange={(e) =>
                      setNewEventForm({
                        ...newEventForm,
                        mission: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      XP mukofot
                    </label>
                    <input
                      type="number"
                      min={0}
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-green outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={newEventForm.rewardXp}
                      onChange={(e) =>
                        setNewEventForm({
                          ...newEventForm,
                          rewardXp: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Coin mukofot
                    </label>
                    <input
                      type="number"
                      min={0}
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-green outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={newEventForm.rewardCoins}
                      onChange={(e) =>
                        setNewEventForm({
                          ...newEventForm,
                          rewardCoins: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Haftalik testlar soni
                    </label>
                    <input
                      type="number"
                      min={1}
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-green outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={newEventForm.weeklySessions}
                      onChange={(e) =>
                        setNewEventForm({
                          ...newEventForm,
                          weeklySessions: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                      Minimum o'rtacha %
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-green outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                      value={newEventForm.minAverageScore}
                      onChange={(e) =>
                        setNewEventForm({
                          ...newEventForm,
                          minAverageScore: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                    Boshlanish sanasi (soat 07:00 da start bo'ladi)
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-green outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                    value={newEventForm.startsAt}
                    onChange={(e) =>
                      setNewEventForm({
                        ...newEventForm,
                        startsAt: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                    Tugash vaqti
                  </label>
                  <input
                    type="datetime-local"
                    className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-green outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                    value={newEventForm.endsAt}
                    onChange={(e) =>
                      setNewEventForm({
                        ...newEventForm,
                        endsAt: e.target.value,
                      })
                    }
                  />
                </div>
              </KumiCard>
            </div>
          )}
        </>
      )}
      {activeTab === "shop" && (
        <>
          {shopLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 rounded-2xl bg-black/5 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <KumiCard bordered className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <KumiCardTitle className="inline-flex items-center gap-2">
                    <Crown className="w-5 h-5 text-kumi-yellow-dark" />
                    Avatar Shop Discount
                  </KumiCardTitle>
                  <KumiButton
                    variant="success"
                    size="sm"
                    icon={<Save className="w-4 h-4" />}
                    loading={shopSaving}
                    onClick={handleSaveShopPromo}
                  >
                    Saqlash
                  </KumiButton>
                </div>
                <p className="text-sm font-semibold text-kumi-muted">
                  Featured avatar uchun chegirma va tugash vaqtini belgilang.
                  Aktiv bo'lsa, shopda avtomatik ko'rinadi.
                </p>

                {shopPromo ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                        Featured avatar
                      </label>
                      <select
                        className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-yellow outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                        value={shopPromo.featuredId}
                        onChange={(e) =>
                          setShopPromo({
                            ...shopPromo,
                            featuredId: e.target.value,
                          })
                        }
                      >
                        {shopItems.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} — {item.price} coins
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                        Discount %
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={90}
                        className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-yellow outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                        value={shopPromo.discountPercent}
                        onChange={(e) =>
                          setShopPromo({
                            ...shopPromo,
                            discountPercent: Number(e.target.value),
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-xs font-extrabold text-kumi-muted mb-1 block">
                        Tugash vaqti
                      </label>
                      <input
                        type="datetime-local"
                        className="w-full px-3 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-yellow outline-none font-semibold text-kumi-text bg-kumi-bg text-sm"
                        value={shopPromo.endsAt ?? ""}
                        onChange={(e) =>
                          setShopPromo({
                            ...shopPromo,
                            endsAt: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-end gap-3">
                      <button
                        onClick={() =>
                          setShopPromo({
                            ...shopPromo,
                            isActive: !shopPromo.isActive,
                          })
                        }
                        className={`px-4 py-2 rounded-2xl text-sm font-extrabold border-2 transition-all ${
                          shopPromo.isActive
                            ? "bg-kumi-green/20 border-kumi-green text-kumi-green-dark"
                            : "bg-black/5 border-black/15 text-kumi-muted"
                        }`}
                      >
                        {shopPromo.isActive ? "✅ Aktiv" : "⏸ Nofaol"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm font-bold text-kumi-muted">
                    Promo ma'lumotlari topilmadi.
                  </p>
                )}

                {shopMsg && (
                  <p className="text-sm font-bold text-kumi-muted">
                    {shopMsg}
                  </p>
                )}
              </KumiCard>
            </div>
          )}
        </>
      )}
    </div>
  );
}
