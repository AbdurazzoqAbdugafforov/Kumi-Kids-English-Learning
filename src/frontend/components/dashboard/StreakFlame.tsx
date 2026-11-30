"use client";

import { useEffect, useMemo, useState } from "react";
import { Flame } from "lucide-react";
import { KumiCard } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";

interface StreakFlameProps {
  streak: number;
  userId: string;
  onGrantBonus: (reason: "streak_restart") => Promise<void>;
}

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function StreakFlame({
  streak,
  userId,
  onGrantBonus,
}: StreakFlameProps) {
  const [showBrokenModal, setShowBrokenModal] = useState(false);
  const [claiming, setClaiming] = useState(false);

  const flameClass =
    streak >= 8
      ? "text-purple-500"
      : streak >= 4
        ? "text-kumi-coral"
        : "text-kumi-yellow-dark";

  const shieldLeft = Math.max(0, 14 - streak);
  const tooltip =
    streak >= 14
      ? "Streak Shield is active: your streak stays safe even if you miss one day!"
      : `Keep it up for ${shieldLeft} more days to unlock Streak Shield!`;

  const brokenKey = useMemo(
    () => `kumi-streak-broken-${userId}-${todayKey()}`,
    [userId],
  );
  const lastStreakKey = useMemo(() => `kumi-last-streak-${userId}`, [userId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prev = Number(localStorage.getItem(lastStreakKey) ?? "0");
    const shown = localStorage.getItem(brokenKey) === "true";

    if (prev >= 2 && streak <= 1 && !shown) {
      setShowBrokenModal(true);
      localStorage.setItem(brokenKey, "true");
    }

    localStorage.setItem(lastStreakKey, String(streak));
  }, [streak, brokenKey, lastStreakKey]);

  const claimRestartBonus = async () => {
    setClaiming(true);
    try {
      await onGrantBonus("streak_restart");
      setShowBrokenModal(false);
    } finally {
      setClaiming(false);
    }
  };

  return (
    <>
      <KumiCard
        variant="yellow"
        bordered
        className="text-center group relative"
      >
        <div className="flex flex-col items-center gap-1">
          <Flame
            className={`w-10 h-10 ${flameClass} ${streak > 0 ? "animate-pulse" : ""}`}
          />
          <p className="text-3xl font-black text-kumi-text">
            {streak}-day streak!
          </p>
          <p className="text-xs font-extrabold text-kumi-muted">
            {streak >= 14 ? "Streak Shield 🛡️" : "Streak active"}
          </p>
        </div>

        <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-10 left-1/2 -translate-x-1/2 rounded-xl bg-kumi-text text-white text-[11px] font-bold px-2.5 py-1.5 w-max max-w-[240px] z-10">
          {tooltip}
        </div>
      </KumiCard>

      {showBrokenModal && (
        <div className="fixed inset-0 z-50 bg-black/35 flex items-center justify-center p-4">
          <KumiCard
            className="w-full max-w-md text-center"
            padding="lg"
            bordered
          >
            <p className="text-4xl mb-2">😔</p>
            <p className="text-xl font-black text-kumi-text">
              Streak broken...
            </p>
            <p className="text-sm font-semibold text-kumi-muted mt-1">
              Complete a lesson today to restart it and earn +20 XP!
            </p>
            <div className="mt-4 flex gap-2 justify-center">
              <KumiButton
                variant="outline"
                onClick={() => setShowBrokenModal(false)}
              >
                Close
              </KumiButton>
              <KumiButton
                variant="secondary"
                onClick={claimRestartBonus}
                loading={claiming}
              >
                Claim +20 XP
              </KumiButton>
            </div>
          </KumiCard>
        </div>
      )}
    </>
  );
}
