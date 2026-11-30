"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Eye, EyeOff, RefreshCw } from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";
import { TestForm } from "@/frontend/components/admin/TestForm";
import type { AdminTestSummary } from "./types";

export function TestsTab() {
  const [tests, setTests] = useState<AdminTestSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTest, setEditingTest] = useState<AdminTestSummary | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadTests = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/tests");
      if (!res.ok) {
        setTests([]);
        return;
      }
      const json = await res.json();
      setTests(json.data?.tests ?? []);
    } catch {
      setTests([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTests();
  }, [loadTests]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this test? This cannot be undone.")) return;
    setDeletingId(id);
    await fetch(`/api/admin/tests/${id}`, { method: "DELETE" });
    setDeletingId(null);
    loadTests();
  };

  const handleTogglePublish = async (test: AdminTestSummary) => {
    await fetch(`/api/admin/tests/${test._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !test.isPublished }),
    });
    loadTests();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-kumi-text">
            Tests ({tests.length})
          </h2>
          <p className="text-sm text-kumi-muted font-semibold">
            Create, edit, publish, or remove student tests.
          </p>
        </div>
        <div className="flex gap-2">
          <KumiButton variant="outline" size="sm" onClick={loadTests}>
            <RefreshCw className="w-4 h-4 mr-1" /> Refresh
          </KumiButton>
          <KumiButton
            size="sm"
            onClick={() => {
              setEditingTest(null);
              setShowForm((prev) => !prev);
            }}
          >
            <Plus className="w-4 h-4 mr-1" />
            {showForm ? "Close Form" : "New Test"}
          </KumiButton>
        </div>
      </div>

      {showForm && (
        <KumiCard padding="md" bordered>
          <KumiCardTitle className="mb-4">
            {editingTest ? `Edit: ${editingTest.title}` : "Create New Test"}
          </KumiCardTitle>
          <TestForm
            initial={
              editingTest
                ? {
                    _id: editingTest._id,
                    title: editingTest.title,
                    description: editingTest.description,
                    difficulty: editingTest.difficulty,
                    category: editingTest.category,
                    timeLimit: editingTest.timeLimit,
                    isPublished: editingTest.isPublished,
                    questions: editingTest.questions.map((q, idx) => ({
                      ...q,
                      id: idx + 1,
                      imageUrl: q.imageUrl ?? "",
                    })),
                  }
                : undefined
            }
            onSaved={() => {
              setShowForm(false);
              setEditingTest(null);
              loadTests();
            }}
            onCancel={() => {
              setShowForm(false);
              setEditingTest(null);
            }}
          />
        </KumiCard>
      )}

      {loading ? (
        <KumiCard padding="md">
          <p className="text-sm font-bold text-kumi-muted">Loading tests...</p>
        </KumiCard>
      ) : tests.length === 0 ? (
        <KumiCard padding="md">
          <p className="text-sm font-bold text-kumi-muted">
            No tests found yet.
          </p>
        </KumiCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tests.map((test) => (
            <KumiCard
              key={test._id}
              padding="md"
              bordered
              className="flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-black text-kumi-text">{test.title}</h3>
                  <KumiBadge
                    label={test.isPublished ? "Published" : "Draft"}
                    variant={test.isPublished ? "green" : "gray"}
                  />
                </div>
                <p className="text-xs font-semibold text-kumi-muted mt-1">
                  {test.category} • {test.difficulty} •{" "}
                  {test.questions?.length ?? 0} questions • {test.timeLimit}s
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <KumiButton
                  variant="outline"
                  size="sm"
                  onClick={() => handleTogglePublish(test)}
                >
                  {test.isPublished ? (
                    <>
                      <EyeOff className="w-4 h-4 mr-1" /> Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 mr-1" /> Publish
                    </>
                  )}
                </KumiButton>
                <KumiButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setEditingTest(test);
                    setShowForm(true);
                  }}
                >
                  <Pencil className="w-4 h-4 mr-1" /> Edit
                </KumiButton>
                <KumiButton
                  variant="danger"
                  size="sm"
                  loading={deletingId === test._id}
                  onClick={() => handleDelete(test._id)}
                >
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </KumiButton>
              </div>
            </KumiCard>
          ))}
        </div>
      )}
    </div>
  );
}
