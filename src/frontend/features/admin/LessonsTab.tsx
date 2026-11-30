"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Pencil, Trash2, RefreshCw } from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";
import { LessonForm } from "@/frontend/components/admin/LessonForm";
import type { AdminLessonSummary } from "./types";

export function LessonsTab() {
  const [lessons, setLessons] = useState<AdminLessonSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingLesson, setEditingLesson] = useState<AdminLessonSummary | null>(
    null,
  );
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadLessons = useCallback(async () => {
    setLoading(true);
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
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLessons();
  }, [loadLessons]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this lesson?")) return;
    setDeletingId(id);
    await fetch(`/api/admin/lessons/${id}`, { method: "DELETE" });
    setDeletingId(null);
    loadLessons();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-kumi-text">
            Lessons ({lessons.length})
          </h2>
          <p className="text-sm text-kumi-muted font-semibold">
            Manage database lessons, vocabulary, reading, and grammar.
          </p>
        </div>
        <div className="flex gap-2">
          <KumiButton variant="outline" size="sm" onClick={loadLessons}>
            <RefreshCw className="w-4 h-4 mr-1" /> Refresh
          </KumiButton>
          <KumiButton
            size="sm"
            onClick={() => {
              setEditingLesson(null);
              setShowForm((prev) => !prev);
            }}
          >
            <Plus className="w-4 h-4 mr-1" />
            {showForm ? "Close Form" : "New Lesson"}
          </KumiButton>
        </div>
      </div>

      {showForm && (
        <KumiCard padding="md" bordered>
          <KumiCardTitle className="mb-4">
            {editingLesson
              ? `Edit Day ${editingLesson.day}: ${editingLesson.title}`
              : "Create New Lesson"}
          </KumiCardTitle>
          <LessonForm
            initial={
              editingLesson
                ? {
                    ...editingLesson,
                    readingQuestions: (editingLesson.readingQuestions ?? []).map(
                      (q, idx) => ({
                        id: q.id ?? idx + 1,
                        prompt: q.prompt ?? q.q ?? "",
                        options: q.options ?? [],
                        answer: q.answer ?? "",
                      }),
                    ),
                    grammarExercises: (editingLesson.grammarExercises ?? []).map(
                      (q, idx) => ({
                        id: q.id ?? idx + 1,
                        prompt: q.prompt ?? "",
                        options: q.options ?? [],
                        answer: q.answer ?? "",
                      }),
                    ),
                    practice: (editingLesson.practice ?? []).map((q, idx) => ({
                      id: q.id ?? idx + 1,
                      prompt: q.prompt ?? "",
                      options: q.options ?? [],
                      answer: q.answer ?? "",
                    })),
                  }
                : undefined
            }
            onSaved={() => {
              setShowForm(false);
              setEditingLesson(null);
              loadLessons();
            }}
            onCancel={() => {
              setShowForm(false);
              setEditingLesson(null);
            }}
          />
        </KumiCard>
      )}

      {loading ? (
        <KumiCard padding="md">
          <p className="text-sm font-bold text-kumi-muted">
            Loading lessons...
          </p>
        </KumiCard>
      ) : lessons.length === 0 ? (
        <KumiCard padding="md">
          <p className="text-sm font-bold text-kumi-muted">
            No custom DB lessons yet.
          </p>
        </KumiCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.map((lesson) => (
            <KumiCard
              key={lesson._id ?? lesson.day}
              padding="md"
              bordered
              className="flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-black text-kumi-text">
                    {lesson.emoji} Day {lesson.day}: {lesson.title}
                  </h3>
                  <KumiBadge
                    label={lesson.isPublished ? "Published" : "Draft"}
                    variant={lesson.isPublished ? "green" : "gray"}
                  />
                </div>
                <p className="text-xs font-semibold text-kumi-muted mt-1">
                  {lesson.category} • {lesson.words?.length ?? 0} words
                </p>
              </div>
              <div className="flex gap-2">
                <KumiButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setEditingLesson(lesson);
                    setShowForm(true);
                  }}
                >
                  <Pencil className="w-4 h-4 mr-1" /> Edit
                </KumiButton>
                {lesson._id && (
                  <KumiButton
                    variant="danger"
                    size="sm"
                    loading={deletingId === lesson._id}
                    onClick={() => handleDelete(lesson._id!)}
                  >
                    <Trash2 className="w-4 h-4 mr-1" /> Delete
                  </KumiButton>
                )}
              </div>
            </KumiCard>
          ))}
        </div>
      )}
    </div>
  );
}
