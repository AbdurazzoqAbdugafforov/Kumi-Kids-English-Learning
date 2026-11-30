"use client";

import { Video } from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";

export default function VideosPage() {
  return (
    <div className="space-y-6 animate-slide-up">
      <KumiCard
        bordered
        className="bg-gradient-to-r from-kumi-blue/10 to-kumi-purple/10"
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <p className="text-sm font-bold text-kumi-muted">Videos</p>
            <h1 className="text-3xl font-black text-kumi-text mt-1 inline-flex items-center gap-2">
              <Video className="w-7 h-7 text-kumi-blue" />
              Video Lessons
            </h1>
          </div>
          <KumiBadge variant="yellow" label="Will be added soon" />
        </div>
      </KumiCard>

      <KumiCard bordered className="space-y-2">
        <KumiCardTitle>Coming Soon</KumiCardTitle>
        <p className="text-sm font-semibold text-kumi-muted">
          Video darslar bo‘limi tez orada qo‘shiladi. Hozircha tayyorlanmoqda.
        </p>
      </KumiCard>
    </div>
  );
}
