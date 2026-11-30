"use client";

import { useState, FormEvent } from "react";
import { Plus, Trash2, Save, X, ChevronDown, ChevronUp } from "lucide-react";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiCard } from "@/frontend/components/ui/KumiCard";

/* ─── types ─────────────────────────────────────────────────────────── */
interface Word {
  english: string;
  uzbek: string;
}

interface Question {
  id: number;
  prompt: string;
  options: string[];
  answer: string;
}

interface LessonFormData {
  day: number;
  title: string;
  emoji: string;
  goal: string;
  category: "Vocabulary" | "Grammar" | "Reading" | "Numbers" | "Alphabet";
  group: string;
  isPublished: boolean;
  words: Word[];
  readingPassage: string;
  readingQuestions: Question[];
  grammarTitle: string;
  grammarRule: string;
  grammarExamples: string[];
  grammarExercises: Question[];
  practice: Question[];
}

interface LessonFormProps {
  initial?: Partial<LessonFormData> & { _id?: string };
  onSaved: () => void;
  onCancel: () => void;
}

/* ─── helpers ───────────────────────────────────────────────────────── */
const newQuestion = (): Question => ({
  id: Date.now() + Math.random(),
  prompt: "",
  options: ["", "", "", ""],
  answer: "",
});

const defaultForm = (): LessonFormData => ({
  day: 1,
  title: "",
  emoji: "📚",
  goal: "",
  category: "Vocabulary",
  group: "Custom",
  isPublished: false,
  words: [{ english: "", uzbek: "" }],
  readingPassage: "",
  readingQuestions: [newQuestion()],
  grammarTitle: "",
  grammarRule: "",
  grammarExamples: [""],
  grammarExercises: [newQuestion()],
  practice: [newQuestion()],
});

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);
  return (
    <KumiCard bordered className="space-y-0 !p-0 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 bg-black/3 hover:bg-black/6 transition-colors"
      >
        <span className="font-extrabold text-kumi-text text-sm">{title}</span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-kumi-muted" />
        ) : (
          <ChevronDown className="w-4 h-4 text-kumi-muted" />
        )}
      </button>
      {open && <div className="p-4 space-y-3">{children}</div>}
    </KumiCard>
  );
}

function InputRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-black/12 bg-white px-3 py-2 text-sm font-semibold text-kumi-text focus:outline-none focus:ring-2 focus:ring-kumi-blue/40";
const textareaCls = `${inputCls} resize-y min-h-[80px]`;

/* ─── QuestionEditor ────────────────────────────────────────────────── */
function QuestionEditor({
  q,
  onChange,
  onRemove,
  index,
}: {
  q: Question;
  index: number;
  onChange: (patch: Partial<Question>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="rounded-xl border border-black/10 bg-black/2 p-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold text-kumi-muted">
          Savol {index + 1}
        </span>
        <button
          type="button"
          onClick={onRemove}
          className="p-1 rounded-lg hover:bg-kumi-coral/15 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5 text-kumi-coral" />
        </button>
      </div>
      <input
        className={inputCls}
        placeholder="Savol matni..."
        value={q.prompt}
        onChange={(e) => onChange({ prompt: e.target.value })}
      />
      <div className="grid grid-cols-2 gap-2">
        {q.options.map((opt, oi) => (
          <input
            key={oi}
            className={inputCls}
            placeholder={`Variant ${oi + 1}`}
            value={opt}
            onChange={(e) => {
              const updated = q.options.map((o, i) =>
                i === oi ? e.target.value : o,
              );
              onChange({ options: updated });
            }}
          />
        ))}
      </div>
      <div>
        <label className="text-xs font-bold text-kumi-muted">
          Correct javob:
        </label>
        <select
          className={inputCls + " mt-1"}
          value={q.answer}
          onChange={(e) => onChange({ answer: e.target.value })}
        >
          <option value="">— tanlang —</option>
          {q.options.filter(Boolean).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

/* ─── Main component ────────────────────────────────────────────────── */
export function LessonForm({ initial, onSaved, onCancel }: LessonFormProps) {
  const isEdit = !!initial?._id;

  const [form, setForm] = useState<LessonFormData>(() => {
    if (!initial) return defaultForm();
    return {
      ...defaultForm(),
      ...initial,
      readingQuestions: (initial.readingQuestions ?? [newQuestion()]).map(
        (q, i) => ({ ...q, id: i }),
      ),
      grammarExercises: (initial.grammarExercises ?? [newQuestion()]).map(
        (q, i) => ({ ...q, id: i + 1000 }),
      ),
      practice: (initial.practice ?? [newQuestion()]).map((q, i) => ({
        ...q,
        id: i + 2000,
      })),
    };
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = <K extends keyof LessonFormData>(k: K, v: LessonFormData[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  /* words */
  const updateWord = (i: number, field: "english" | "uzbek", val: string) => {
    const words = form.words.map((w, idx) =>
      idx === i ? { ...w, [field]: val } : w,
    );
    set("words", words);
  };
  const addWord = () =>
    set("words", [...form.words, { english: "", uzbek: "" }]);
  const removeWord = (i: number) =>
    set(
      "words",
      form.words.filter((_, idx) => idx !== i),
    );

  /* generic question helpers */
  const updateQ = (
    field: "readingQuestions" | "grammarExercises" | "practice",
    id: number,
    patch: Partial<Question>,
  ) =>
    set(
      field,
      (form[field] as Question[]).map((q) =>
        q.id === id ? { ...q, ...patch } : q,
      ),
    );
  const addQ = (field: "readingQuestions" | "grammarExercises" | "practice") =>
    set(field, [...(form[field] as Question[]), newQuestion()]);
  const removeQ = (
    field: "readingQuestions" | "grammarExercises" | "practice",
    id: number,
  ) =>
    set(
      field,
      (form[field] as Question[]).filter((q) => q.id !== id),
    );

  /* grammar examples */
  const updateExample = (i: number, val: string) =>
    set(
      "grammarExamples",
      form.grammarExamples.map((e, idx) => (idx === i ? val : e)),
    );
  const addExample = () =>
    set("grammarExamples", [...form.grammarExamples, ""]);
  const removeExample = (i: number) =>
    set(
      "grammarExamples",
      form.grammarExamples.filter((_, idx) => idx !== i),
    );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) {
      setError("Dars nomi majburiy!");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...form,
        readingQuestions: form.readingQuestions.map(({ id: _id, ...q }) => q),
        grammarExercises: form.grammarExercises.map(({ id: _id, ...q }) => q),
        practice: form.practice.map(({ id: _id, ...q }) => q),
      };

      const url = isEdit
        ? `/api/admin/lessons/${initial!._id}`
        : "/api/admin/lessons";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const json = await res.json();
        setError(json.message ?? "Errorlik yuz berdi");
        return;
      }
      onSaved();
    } catch {
      setError("Server bilan bog'lanishda xatolik.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-2xl bg-kumi-coral/15 border border-kumi-coral/40 px-4 py-3 text-sm font-bold text-kumi-coral">
          {error}
        </div>
      )}

      {/* ── Basic info ── */}
      <Section title="📋 Main ma'lumotlar">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <InputRow label="Kun #">
            <input
              type="number"
              min={1}
              max={100}
              className={inputCls}
              value={form.day}
              onChange={(e) => set("day", Number(e.target.value))}
            />
          </InputRow>
          <InputRow label="Emoji">
            <input
              className={inputCls}
              value={form.emoji}
              onChange={(e) => set("emoji", e.target.value)}
            />
          </InputRow>
          <InputRow label="Kategoriya">
            <select
              className={inputCls}
              value={form.category}
              onChange={(e) =>
                set("category", e.target.value as LessonFormData["category"])
              }
            >
              {["Vocabulary", "Grammar", "Reading", "Numbers", "Alphabet"].map(
                (c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ),
              )}
            </select>
          </InputRow>
          <InputRow label="Holati">
            <select
              className={inputCls}
              value={form.isPublished ? "1" : "0"}
              onChange={(e) => set("isPublished", e.target.value === "1")}
            >
              <option value="0">Draft</option>
              <option value="1">Published</option>
            </select>
          </InputRow>
        </div>
        <InputRow label="Dars nomi *">
          <input
            className={inputCls}
            placeholder="Masalan: Animals - Hayvonlar"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
          />
        </InputRow>
        <InputRow label="Maqsad">
          <input
            className={inputCls}
            placeholder="Dars maqsadi..."
            value={form.goal}
            onChange={(e) => set("goal", e.target.value)}
          />
        </InputRow>
        <InputRow label="Guruh">
          <input
            className={inputCls}
            placeholder="Masalan: Animal World"
            value={form.group}
            onChange={(e) => set("group", e.target.value)}
          />
        </InputRow>
      </Section>

      {/* ── Words ── */}
      <Section title="📝 Words">
        <div className="space-y-2">
          {form.words.map((w, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input
                className={inputCls}
                placeholder="English"
                value={w.english}
                onChange={(e) => updateWord(i, "english", e.target.value)}
              />
              <input
                className={inputCls}
                placeholder="O'zbek tarjima"
                value={w.uzbek}
                onChange={(e) => updateWord(i, "uzbek", e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeWord(i)}
                disabled={form.words.length <= 1}
                className="p-2 rounded-xl hover:bg-kumi-coral/15 disabled:opacity-30 transition-colors shrink-0"
              >
                <Trash2 className="w-4 h-4 text-kumi-coral" />
              </button>
            </div>
          ))}
        </div>
        <KumiButton
          type="button"
          variant="outline"
          size="sm"
          icon={<Plus className="w-4 h-4" />}
          onClick={addWord}
        >
          So'z qo'shish
        </KumiButton>
      </Section>

      {/* ── Reading ── */}
      <Section title="📖 Reading">
        <InputRow label="Matn (passage)">
          <textarea
            className={textareaCls}
            placeholder="Reading matni..."
            value={form.readingPassage}
            onChange={(e) => set("readingPassage", e.target.value)}
          />
        </InputRow>
        <p className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
          Savollar
        </p>
        {form.readingQuestions.map((q, i) => (
          <QuestionEditor
            key={q.id}
            q={q}
            index={i}
            onChange={(patch) => updateQ("readingQuestions", q.id, patch)}
            onRemove={() => removeQ("readingQuestions", q.id)}
          />
        ))}
        <KumiButton
          type="button"
          variant="outline"
          size="sm"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => addQ("readingQuestions")}
        >
          Savol qo'shish
        </KumiButton>
      </Section>

      {/* ── Grammar ── */}
      <Section title="📘 Grammatika">
        <div className="grid sm:grid-cols-2 gap-3">
          <InputRow label="Grammatika sarlavhasi">
            <input
              className={inputCls}
              placeholder="Masalan: am / is / are"
              value={form.grammarTitle}
              onChange={(e) => set("grammarTitle", e.target.value)}
            />
          </InputRow>
          <InputRow label="Qoida">
            <input
              className={inputCls}
              placeholder="Qoida matni..."
              value={form.grammarRule}
              onChange={(e) => set("grammarRule", e.target.value)}
            />
          </InputRow>
        </div>
        <InputRow label="Misollar">
          <div className="space-y-2">
            {form.grammarExamples.map((ex, i) => (
              <div key={i} className="flex gap-2 items-center">
                <input
                  className={inputCls}
                  placeholder={`Misol ${i + 1}`}
                  value={ex}
                  onChange={(e) => updateExample(i, e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => removeExample(i)}
                  disabled={form.grammarExamples.length <= 1}
                  className="p-2 rounded-xl hover:bg-kumi-coral/15 disabled:opacity-30 transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4 text-kumi-coral" />
                </button>
              </div>
            ))}
            <KumiButton
              type="button"
              variant="outline"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
              onClick={addExample}
            >
              Misol qo'shish
            </KumiButton>
          </div>
        </InputRow>
        <p className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
          Mashqlar
        </p>
        {form.grammarExercises.map((q, i) => (
          <QuestionEditor
            key={q.id}
            q={q}
            index={i}
            onChange={(patch) => updateQ("grammarExercises", q.id, patch)}
            onRemove={() => removeQ("grammarExercises", q.id)}
          />
        ))}
        <KumiButton
          type="button"
          variant="outline"
          size="sm"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => addQ("grammarExercises")}
        >
          Mashq qo'shish
        </KumiButton>
      </Section>

      {/* ── Practice ── */}
      <Section title="🧩 Mini Mashq (Practice)">
        {form.practice.map((q, i) => (
          <QuestionEditor
            key={q.id}
            q={q}
            index={i}
            onChange={(patch) => updateQ("practice", q.id, patch)}
            onRemove={() => removeQ("practice", q.id)}
          />
        ))}
        <KumiButton
          type="button"
          variant="outline"
          size="sm"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => addQ("practice")}
        >
          Savol qo'shish
        </KumiButton>
      </Section>

      {/* ── Actions ── */}
      <div className="flex gap-3 flex-wrap pt-2">
        <KumiButton
          type="submit"
          variant="success"
          icon={<Save className="w-4 h-4" />}
          disabled={loading}
        >
          {loading ? "Saqlanmoqda..." : isEdit ? "Save" : "Yaratish"}
        </KumiButton>
        <KumiButton
          type="button"
          variant="outline"
          icon={<X className="w-4 h-4" />}
          onClick={onCancel}
        >
          Bekor qilish
        </KumiButton>
      </div>
    </form>
  );
}
