"use client";

import { useEffect, useState } from "react";
import { Gift, Sparkles, CalendarDays, Trophy } from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";
import { useAuth } from "@/frontend/components/providers/AuthProvider";

type EventState = {
  event: {
    id: string;
    title: string;
    rewardXp: number;
    rewardCoins: number;
    mission: string;
    endsAt: string;
    startsAt?: string;
    requirements: {
      weeklySessions: number;
      minAverageScore: number;
    };
  };
  claimed: boolean;
  status: {
    eligible: boolean;
    expired: boolean;
    notStarted?: boolean;
    missionComplete?: boolean;
    progress: {
      sessionsCompleted: number;
      requiredSessions: number;
      averageScore: number;
      requiredAverage: number;
      sessionsDisplay?: number;
    };
  };
  user: {
    coins: number;
    xp: number;
  };
};

export default function SeasonalEventPage() {
  const { refresh } = useAuth();
  const [data, setData] = useState<EventState | null>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/seasonal-event");
      const json = await res.json();
      if (!res.ok) {
        setMessage(json.message || "Event not available");
        setData(null);
      } else {
        setData(json.data as EventState);
      }
    } catch {
      setMessage("Could not load event");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const claimReward = async () => {
    setClaiming(true);
    setMessage(null);
    try {
      const res = await fetch("/api/seasonal-event", { method: "POST" });
      const json = await res.json();
      if (!res.ok) {
        setMessage(json.message || "Could not claim reward");
      } else {
        setData(json.data as EventState);
        setMessage("Reward claimed! 🎉");
        await refresh();
      }
    } catch {
      setMessage("Could not claim reward");
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-kumi-blue border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <KumiCard bordered>
        <p className="font-bold text-kumi-muted">
          {message ?? "No event found."}
        </p>
      </KumiCard>
    );
  }

  const endDate = new Date(data.event.endsAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const startDate = data.event.startsAt
    ? new Date(data.event.startsAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  const sessionsPct = Math.min(
    100,
    Math.round(
      (data.status.progress.sessionsCompleted /
        data.status.progress.requiredSessions) *
        100,
    ),
  );
  const averagePct = Math.min(
    100,
    Math.round(
      (data.status.progress.averageScore /
        data.status.progress.requiredAverage) *
        100,
    ),
  );

  // Use API-provided display value if available
  const sessionsDisplay =
    data.status.progress.sessionsDisplay ??
    Math.min(
      data.status.progress.sessionsCompleted,
      data.status.progress.requiredSessions,
    );

  // Mission complete logic (fix: define before render)
  const missionComplete =
    data.status.missionComplete ??
    (!data.status.expired &&
      !data.status.notStarted &&
      data.status.progress.sessionsCompleted >=
        data.status.progress.requiredSessions &&
      data.status.progress.averageScore >=
        data.status.progress.requiredAverage);

  return (
    <div className="space-y-6 animate-slide-up">
      <KumiCard
        bordered
        className="bg-gradient-to-r from-kumi-purple/10 to-kumi-yellow/10"
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <p className="text-sm font-bold text-kumi-muted">Seasonal Event</p>
            <h1 className="text-3xl font-black text-kumi-text mt-1 inline-flex items-center gap-2">
              <Sparkles className="w-7 h-7 text-kumi-purple" />
              {data.event.title}
            </h1>
          </div>
          <KumiBadge
            variant={
              data.claimed
                ? "green"
                : data.status.notStarted
                  ? "yellow"
                  : missionComplete
                    ? "blue"
                    : "purple"
            }
            label={
              data.claimed
                ? "Reward Claimed"
                : data.status.expired
                  ? "Event Ended"
                  : data.status.notStarted
                    ? "Starts Soon"
                    : missionComplete
                      ? "Mission Complete"
                      : "Active Event"
            }
          />
        </div>
      </KumiCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <KumiCard bordered className="lg:col-span-2 space-y-4">
          <KumiCardTitle className="inline-flex items-center gap-2">
            <Trophy className="w-5 h-5 text-kumi-yellow-dark" /> Mission
          </KumiCardTitle>
          <p className="text-lg font-bold text-kumi-text whitespace-pre-line">
            {data.event.mission}
          </p>
          <p className="text-sm text-kumi-muted inline-flex items-center gap-2">
            <CalendarDays className="w-4 h-4" /> Ends on {endDate}
          </p>
          {startDate && (
            <p className="text-sm text-kumi-muted inline-flex items-center gap-2">
              <CalendarDays className="w-4 h-4" /> Starts on {startDate} at 7:00
              AM
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-kumi-blue/30 bg-kumi-blue/10 px-3 py-3 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-kumi-muted">
                <span>Tests this week</span>
                <span className="text-kumi-text">
                  {sessionsDisplay}/{data.status.progress.requiredSessions}
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/60 overflow-hidden">
                <div
                  className="h-full bg-kumi-blue rounded-full transition-all"
                  style={{ width: `${sessionsPct}%` }}
                />
              </div>
              {data.status.progress.sessionsCompleted >
                data.status.progress.requiredSessions && (
                <p className="text-[11px] font-semibold text-kumi-muted">
                  Completed {data.status.progress.sessionsCompleted} total this
                  week
                </p>
              )}
            </div>
            <div className="rounded-2xl border border-kumi-green/30 bg-kumi-green/10 px-3 py-3 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-kumi-muted">
                <span>Average score</span>
                <span className="text-kumi-text">
                  {data.status.progress.averageScore}% /{" "}
                  {data.status.progress.requiredAverage}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/60 overflow-hidden">
                <div
                  className="h-full bg-kumi-green rounded-full transition-all"
                  style={{ width: `${averagePct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <KumiBadge label={`+${data.event.rewardXp} XP`} variant="blue" />
            <KumiBadge
              label={`+${data.event.rewardCoins} Kumi Dollar`}
              variant="yellow"
            />
          </div>

          <KumiButton
            variant={
              data.claimed
                ? "outline"
                : missionComplete
                  ? "primary"
                  : "secondary"
            }
            disabled={
              data.claimed ||
              claiming ||
              !missionComplete ||
              data.status.expired ||
              data.status.notStarted
            }
            loading={claiming}
            icon={<Gift className="w-4 h-4" />}
            onClick={claimReward}
          >
            {data.claimed
              ? "Already Claimed"
              : data.status.expired
                ? "Event Ended"
                : data.status.notStarted
                  ? "Event Not Started"
                  : missionComplete
                    ? "Claim Event Reward"
                    : "Complete Mission First"}
          </KumiButton>

          {message && (
            <p className="text-sm font-bold text-kumi-muted">{message}</p>
          )}
        </KumiCard>

        <KumiCard bordered className="space-y-2">
          <KumiCardTitle>Your Balance</KumiCardTitle>
          <p className="text-sm font-bold text-kumi-muted">Kumi Dollar</p>
          <p className="text-3xl font-black text-kumi-text">
            {data.user.coins}
          </p>
          <p className="text-sm font-bold text-kumi-muted pt-2">XP</p>
          <p className="text-3xl font-black text-kumi-text">{data.user.xp}</p>
        </KumiCard>
      </div>
    </div>
  );
}
