"use client";

import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiCard } from "@/frontend/components/ui/KumiCard";

interface LevelUpCelebrationProps {
  open: boolean;
  level: number;
  oldAvatar: string;
  newAvatar: string;
  badgeName: string;
  onClose: () => void;
  onViewBadges: () => void;
}

export function LevelUpCelebration({
  open,
  level,
  oldAvatar,
  newAvatar,
  badgeName,
  onClose,
  onViewBadges,
}: LevelUpCelebrationProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 text-2xl animate-bounce">
          🎊
        </div>
        <div className="absolute top-16 right-14 text-2xl animate-pulse">
          ✨
        </div>
        <div className="absolute bottom-16 left-20 text-2xl animate-bounce">
          ⭐
        </div>
        <div className="absolute bottom-12 right-20 text-2xl animate-pulse">
          🎉
        </div>
      </div>

      <KumiCard
        className="relative w-full max-w-xl border-2 border-kumi-yellow/50 bg-white"
        padding="lg"
      >
        <p className="text-2xl font-black text-kumi-text text-center">
          Level {level} ga o'tding! Super qahramonsan! 🦸‍♂️
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 items-center">
          <div className="rounded-2xl bg-black/3 border border-black/10 p-4 text-center">
            <p className="text-xs font-extrabold text-kumi-muted">Old avatar</p>
            <p className="text-5xl mt-2">{oldAvatar}</p>
          </div>
          <div className="rounded-2xl bg-kumi-blue/10 border border-kumi-blue/30 p-4 text-center animate-pulse">
            <p className="text-xs font-extrabold text-kumi-blue-dark">
              New avatar
            </p>
            <p className="text-5xl mt-2">{newAvatar}</p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-kumi-yellow/40 bg-kumi-yellow/20 px-4 py-3 text-center">
          <p className="text-sm font-extrabold text-kumi-text">
            New badge: {badgeName} 🌟
          </p>
        </div>

        <div className="mt-5 flex gap-2 justify-end flex-wrap">
          <KumiButton variant="outline" onClick={onClose}>
            Continue
          </KumiButton>
          <KumiButton variant="secondary" onClick={onViewBadges}>
            Badge'larni ko'rish
          </KumiButton>
        </div>
      </KumiCard>
    </div>
  );
}
