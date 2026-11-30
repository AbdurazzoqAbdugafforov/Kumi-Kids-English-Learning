"use client";

import { useCallback, useEffect, useState } from "react";
import { Save, RefreshCw } from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { formatDateInput, type AdminEventConfig } from "./types";

export function EventTab() {
  const [eventForm, setEventForm] = useState<AdminEventConfig | null>(null);
  const [claimCount, setClaimCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const loadEvent = useCallback(async () => {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/seasonal-event");
      const json = await res.json();
      if (!res.ok) {
        setEventForm(null);
        setMsg(json.message ?? "Event not found");
        return;
      }
      const e = json.data.event;
      setEventForm({
        ...e,
        startsAt: formatDateInput(e.startsAt, false),
        endsAt: formatDateInput(e.endsAt, true),
      });
      setClaimCount(json.data.claimCount ?? 0);
    } catch {
      setMsg("Network error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvent();
  }, [loadEvent]);

  const handleSave = async () => {
    if (!eventForm) return;
    setSaving(true);
    setMsg(null);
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
      setMsg(res.ok ? "✅ Event saved" : (json.message ?? "Save failed"));
      if (res.ok) await loadEvent();
    } catch {
      setMsg("Network error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <KumiCard padding="md">
        <p className="text-sm font-bold text-kumi-muted">Loading event...</p>
      </KumiCard>
    );
  }

  return (
    <KumiCard padding="md" bordered className="space-y-4">
      <div className="flex items-center justify-between">
        <KumiCardTitle>
          Seasonal Event (Claims: {claimCount})
        </KumiCardTitle>
        <KumiButton variant="outline" size="sm" onClick={loadEvent}>
          <RefreshCw className="w-4 h-4 mr-1" /> Refresh
        </KumiButton>
      </div>

      {msg && <p className="text-sm font-bold text-kumi-blue">{msg}</p>}

      {eventForm && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            value={eventForm.title}
            onChange={(e) =>
              setEventForm({ ...eventForm, title: e.target.value })
            }
            placeholder="Event title"
            className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold"
          />
          <input
            value={eventForm.mission}
            onChange={(e) =>
              setEventForm({ ...eventForm, mission: e.target.value })
            }
            placeholder="Mission description"
            className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold"
          />
          <input
            type="number"
            value={eventForm.rewardXp}
            onChange={(e) =>
              setEventForm({ ...eventForm, rewardXp: Number(e.target.value) })
            }
            placeholder="Reward XP"
            className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold"
          />
          <input
            type="number"
            value={eventForm.rewardCoins}
            onChange={(e) =>
              setEventForm({
                ...eventForm,
                rewardCoins: Number(e.target.value),
              })
            }
            placeholder="Reward Coins"
            className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold"
          />
          <input
            type="date"
            value={eventForm.startsAt}
            onChange={(e) =>
              setEventForm({ ...eventForm, startsAt: e.target.value })
            }
            className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold"
          />
          <input
            type="datetime-local"
            value={eventForm.endsAt}
            onChange={(e) =>
              setEventForm({ ...eventForm, endsAt: e.target.value })
            }
            className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold"
          />
          <div className="md:col-span-2 flex items-center justify-between">
            <label className="flex items-center gap-2 font-bold text-sm">
              <input
                type="checkbox"
                checked={eventForm.isActive}
                onChange={(e) =>
                  setEventForm({ ...eventForm, isActive: e.target.checked })
                }
              />
              Event Active
            </label>
            <KumiButton loading={saving} onClick={handleSave}>
              <Save className="w-4 h-4 mr-1" /> Save Event
            </KumiButton>
          </div>
        </div>
      )}
    </KumiCard>
  );
}
