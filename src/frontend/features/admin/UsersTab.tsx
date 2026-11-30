"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Trash2 } from "lucide-react";
import { KumiCard } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";
import type { AdminUserSummary } from "./types";

export function UsersTab() {
  const [users, setUsers] = useState<AdminUserSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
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
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const updateUser = async (
    id: string,
    payload: { role?: "student" | "admin"; plan?: "free" | "pro" | "premium" },
  ) => {
    setBusyId(id);
    await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setBusyId(null);
    loadUsers();
  };

  const deleteUser = async (id: string) => {
    if (!confirm("Delete this user permanently?")) return;
    setBusyId(id);
    await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    setBusyId(null);
    loadUsers();
  };

  const filtered = users.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search user by name or email..."
          className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold text-sm w-full sm:w-72"
        />
        <KumiButton variant="outline" size="sm" onClick={loadUsers}>
          <RefreshCw className="w-4 h-4 mr-1" /> Refresh ({users.length})
        </KumiButton>
      </div>

      {loading ? (
        <KumiCard padding="md">
          <p className="text-sm font-bold text-kumi-muted">Loading users...</p>
        </KumiCard>
      ) : (
        <div className="space-y-3">
          {filtered.map((u) => (
            <KumiCard
              key={u._id}
              padding="sm"
              bordered
              className="flex flex-wrap items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-kumi-text">{u.name}</span>
                  <KumiBadge
                    label={u.role}
                    variant={u.role === "admin" ? "purple" : "blue"}
                  />
                  <KumiBadge
                    label={(u.plan ?? "free").toUpperCase()}
                    variant="yellow"
                  />
                </div>
                <p className="text-xs font-semibold text-kumi-muted">
                  {u.email} • Lv.{u.level} • {u.xp} XP • 🔥 {u.streak}d
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={u.plan ?? "free"}
                  disabled={busyId === u._id}
                  onChange={(e) =>
                    updateUser(u._id, {
                      plan: e.target.value as "free" | "pro" | "premium",
                    })
                  }
                  className="px-3 py-1.5 rounded-xl border-2 border-black/10 text-xs font-bold"
                >
                  <option value="free">FREE</option>
                  <option value="pro">PRO</option>
                  <option value="premium">PREMIUM</option>
                </select>
                <KumiButton
                  variant="outline"
                  size="sm"
                  disabled={busyId === u._id}
                  onClick={() =>
                    updateUser(u._id, {
                      role: u.role === "admin" ? "student" : "admin",
                    })
                  }
                >
                  {u.role === "admin" ? "Make Student" : "Make Admin"}
                </KumiButton>
                <KumiButton
                  variant="danger"
                  size="sm"
                  disabled={busyId === u._id}
                  onClick={() => deleteUser(u._id)}
                >
                  <Trash2 className="w-4 h-4" />
                </KumiButton>
              </div>
            </KumiCard>
          ))}
        </div>
      )}
    </div>
  );
}
