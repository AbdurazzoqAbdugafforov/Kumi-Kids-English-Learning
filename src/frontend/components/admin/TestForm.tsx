"use client";

import { useState, FormEvent, useCallback } from "react";
import {
  Plus,
  Trash2,
  Save,
  X,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
} from "lucide-react";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiCard } from "@/frontend/components/ui/KumiCard";
import { DifficultyBadge } from "@/frontend/components/ui/KumiBadge";

interface Question {
  id: number;
  type: "multiple_choice" | "picture_matching";
  question: string;
  imageUrl: string;
  options: string[];
  answer: string;
  points: number;
}

interface TestFormData {
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  timeLimit: number;
  isPublished: boolean;
  questions: Question[];
}

const defaultQuestion = (): Question => ({
  id: Date.now(),
  type: "multiple_choice",
  question: "",
  imageUrl: "",
  options: ["", "", "", ""],
  answer: "",
  points: 10,
});

interface TestFormProps {
  initial?: Partial<TestFormData> & { _id?: string };
  onSaved: () => void;
  onCancel: () => void;
}

export function TestForm({ initial, onSaved, onCancel }: TestFormProps) {
  const isEdit = !!initial?._id;

  const [form, setForm] = useState<TestFormData>({
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    difficulty: initial?.difficulty ?? "easy",
    category: initial?.category ?? "",
    timeLimit: initial?.timeLimit ?? 300,
    isPublished: initial?.isPublished ?? false,
    questions: initial?.questions?.map((q: any, i: number) => ({
      ...q,
      id: i,
    })) ?? [defaultQuestion()],
  });

  const [expanded, setExpanded] = useState<number[]>([0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleExpand = (id: number) =>
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const updateForm = <K extends keyof TestFormData>(
    key: K,
    value: TestFormData[K],
  ) => setForm((f) => ({ ...f, [key]: value }));

  const updateQuestion = (id: number, patch: Partial<Question>) =>
    setForm((f) => ({
      ...f,
      questions: f.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)),
    }));

  const updateOption = (qId: number, optIdx: number, text: string) =>
    updateQuestion(qId, {
      options: form.questions
        .find((q) => q.id === qId)!
        .options.map((o, i) => (i === optIdx ? text : o)),
    });

  const addQuestion = () => {
    const nq = defaultQuestion();
    setForm((f) => ({ ...f, questions: [...f.questions, nq] }));
    setExpanded((prev) => [...prev, nq.id]);
  };

  const removeQuestion = (id: number) => {
    if (form.questions.length <= 1) return;
    setForm((f) => ({
      ...f,
      questions: f.questions.filter((q) => q.id !== id),
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        ...form,
        questions: form.questions.map(({ id: _id, ...q }) => q),
      };

      const url = isEdit
        ? `/api/admin/tests/${initial!._id}`
        : "/api/admin/tests";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!json.success) throw new Error(json.message);

      onSaved();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save test");
    } finally {
      setLoading(false);
    }
  };

  const CATEGORIES = [
    "Vocabulary",
    "Grammar",
    "Reading",
    "Listening",
    "Speaking",
    "Pronunciation",
    "Writing",
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic info */}
      <KumiCard padding="md">
        <h3 className="text-lg font-extrabold text-kumi-text mb-4">
          Test Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Title */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-extrabold text-kumi-text mb-1">
              Title *
            </label>
            <input
              required
              value={form.title}
              onChange={(e) => updateForm("title", e.target.value)}
              placeholder="e.g. Basic Vocabulary Test 1"
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-black/10 bg-white font-semibold focus:border-kumi-yellow focus:outline-none"
            />
          </div>

          {/* Description */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-extrabold text-kumi-text mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => updateForm("description", e.target.value)}
              placeholder="Optional test description"
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-black/10 bg-white font-semibold focus:border-kumi-yellow focus:outline-none resize-none"
            />
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-sm font-extrabold text-kumi-text mb-1">
              Difficulty *
            </label>
            <select
              value={form.difficulty}
              onChange={(e) =>
                updateForm(
                  "difficulty",
                  e.target.value as "easy" | "medium" | "hard",
                )
              }
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-black/10 bg-white font-semibold focus:border-kumi-yellow focus:outline-none"
            >
              {["easy", "medium", "hard"].map((d) => (
                <option key={d} value={d}>
                  {d.charAt(0).toUpperCase() + d.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-extrabold text-kumi-text mb-1">
              Category *
            </label>
            <select
              value={form.category}
              onChange={(e) => updateForm("category", e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-black/10 bg-white font-semibold focus:border-kumi-yellow focus:outline-none"
            >
              <option value="">Select category…</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Time limit */}
          <div>
            <label className="block text-sm font-extrabold text-kumi-text mb-1">
              Time Limit (seconds)
            </label>
            <input
              type="number"
              min={30}
              value={form.timeLimit}
              onChange={(e) =>
                updateForm("timeLimit", parseInt(e.target.value))
              }
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-black/10 bg-white font-semibold focus:border-kumi-yellow focus:outline-none"
            />
          </div>

          {/* Published */}
          <div className="flex items-center gap-3 pt-6">
            <button
              type="button"
              onClick={() => updateForm("isPublished", !form.isPublished)}
              className={`relative w-12 h-6 rounded-full transition-colors ${form.isPublished ? "bg-kumi-green" : "bg-gray-300"}`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.isPublished ? "translate-x-7" : "translate-x-1"}`}
              />
            </button>
            <span className="font-bold text-kumi-text flex items-center gap-2">
              {form.isPublished ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
              {form.isPublished ? "Published" : "Draft"}
            </span>
          </div>
        </div>
      </KumiCard>

      {/* Questions */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-kumi-text">
            Questions ({form.questions.length})
          </h3>
          <KumiButton
            type="button"
            size="sm"
            variant="secondary"
            icon={<Plus className="w-4 h-4" />}
            onClick={addQuestion}
          >
            Add Question
          </KumiButton>
        </div>

        {form.questions.map((q, qi) => {
          const isOpen = expanded.includes(q.id);
          return (
            <KumiCard key={q.id} padding="none" className="overflow-hidden">
              {/* Question header */}
              <button
                type="button"
                onClick={() => toggleExpand(q.id)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-black/5 transition-colors text-left"
              >
                <span className="font-bold text-kumi-text truncate flex-1 mr-4">
                  Q{qi + 1}:{" "}
                  {q.question || (
                    <span className="text-kumi-muted italic">Not set</span>
                  )}
                </span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <DifficultyBadge
                    difficulty={
                      q.type === "picture_matching" ? "medium" : "easy"
                    }
                  />
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 space-y-4 border-t border-black/5">
                  {/* Type */}
                  <div className="pt-3">
                    <label className="block text-xs font-extrabold text-kumi-text mb-1">
                      Question Type
                    </label>
                    <select
                      value={q.type}
                      onChange={(e) =>
                        updateQuestion(q.id, { type: e.target.value as any })
                      }
                      className="px-3 py-2 rounded-xl border-2 border-black/10 bg-white font-semibold text-sm focus:border-kumi-yellow focus:outline-none"
                    >
                      <option value="multiple_choice">Multiple Choice</option>
                      <option value="picture_matching">Picture Matching</option>
                    </select>
                  </div>

                  {/* Question text */}
                  <div>
                    <label className="block text-xs font-extrabold text-kumi-text mb-1">
                      Question *
                    </label>
                    <input
                      required
                      value={q.question}
                      onChange={(e) =>
                        updateQuestion(q.id, { question: e.target.value })
                      }
                      placeholder="Enter the question…"
                      className="w-full px-3 py-2 rounded-xl border-2 border-black/10 bg-white font-semibold text-sm focus:border-kumi-yellow focus:outline-none"
                    />
                  </div>

                  {/* Image URL (for picture matching) */}
                  {q.type === "picture_matching" && (
                    <div>
                      <label className="block text-xs font-extrabold text-kumi-text mb-1">
                        Image URL *
                      </label>
                      <input
                        value={q.imageUrl}
                        onChange={(e) =>
                          updateQuestion(q.id, { imageUrl: e.target.value })
                        }
                        placeholder="https://..."
                        className="w-full px-3 py-2 rounded-xl border-2 border-black/10 bg-white font-semibold text-sm focus:border-kumi-yellow focus:outline-none"
                      />
                    </div>
                  )}

                  {/* Options */}
                  <div>
                    <label className="block text-xs font-extrabold text-kumi-text mb-2">
                      Answer Options (mark the correct one)
                    </label>
                    <div className="space-y-2">
                      {q.options.map((opt, oi) => (
                        <div key={oi} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`answer-${q.id}`}
                            checked={q.answer === opt && opt !== ""}
                            onChange={() =>
                              updateQuestion(q.id, { answer: opt })
                            }
                            className="accent-kumi-yellow w-4 h-4 flex-shrink-0"
                          />
                          <input
                            value={opt}
                            onChange={(e) => {
                              updateOption(q.id, oi, e.target.value);
                              if (q.answer === opt)
                                updateQuestion(q.id, {
                                  answer: e.target.value,
                                });
                            }}
                            placeholder={`Option ${String.fromCharCode(65 + oi)}`}
                            className="flex-1 px-3 py-1.5 rounded-xl border-2 border-black/10 bg-white font-semibold text-sm focus:border-kumi-yellow focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-kumi-muted mt-1">
                      Select the radio button next to the correct answer
                    </p>
                  </div>

                  {/* Points */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-extrabold text-kumi-text">
                        Points:
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={q.points}
                        onChange={(e) =>
                          updateQuestion(q.id, {
                            points: parseInt(e.target.value),
                          })
                        }
                        className="w-16 px-2 py-1 rounded-xl border-2 border-black/10 bg-white font-semibold text-sm focus:border-kumi-yellow focus:outline-none"
                      />
                    </div>
                    {form.questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeQuestion(q.id)}
                        className="flex items-center gap-1 text-kumi-coral hover:text-kumi-coral-dark font-bold text-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              )}
            </KumiCard>
          );
        })}
      </div>

      {/* Error */}
      {error && (
        <div className="bg-kumi-coral/10 border-2 border-kumi-coral rounded-2xl p-3 text-kumi-coral font-bold text-sm text-center">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 justify-end">
        <KumiButton
          type="button"
          variant="ghost"
          icon={<X className="w-4 h-4" />}
          onClick={onCancel}
        >
          Cancel
        </KumiButton>
        <KumiButton
          type="submit"
          variant="success"
          loading={loading}
          icon={<Save className="w-4 h-4" />}
        >
          {isEdit ? "Save Changes" : "Create Test"}
        </KumiButton>
      </div>
    </form>
  );
}
