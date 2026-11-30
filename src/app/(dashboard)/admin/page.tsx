"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  BookOpen,
  FlaskConical,
  Users,
  Sparkles,
  Store,
  Gamepad2,
  Inbox,
} from "lucide-react";
import { useAuth } from "@/frontend/components/providers/AuthProvider";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { TestsTab } from "@/frontend/features/admin/TestsTab";
import { LessonsTab } from "@/frontend/features/admin/LessonsTab";
import { UsersTab } from "@/frontend/features/admin/UsersTab";
import { EventTab } from "@/frontend/features/admin/EventTab";
import { ShopTab } from "@/frontend/features/admin/ShopTab";
import { GameItemAdmin } from "@/frontend/components/admin/GameItemAdmin";

type AdminTab = "tests" | "lessons" | "users" | "event" | "shop" | "games";

const TABS: Array<{ id: AdminTab; label: string; icon: typeof FlaskConical }> = [
  { id: "tests", label: "Tests", icon: FlaskConical },
  { id: "lessons", label: "Lessons", icon: BookOpen },
  { id: "users", label: "Users", icon: Users },
  { id: "games", label: "Games", icon: Gamepad2 },
  { id: "event", label: "Event", icon: Sparkles },
  { id: "shop", label: "Shop", icon: Store },
];

export default function AdminPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("tests");

  useEffect(() => {
    if (!loading && user?.role !== "admin") {
      router.push("/dashboard");
    }
  }, [loading, user?.role, router]);

  if (loading || user?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-kumi-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-kumi-purple/15 text-kumi-purple flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-kumi-text">
              Admin Panel
            </h1>
            <p className="text-sm font-semibold text-kumi-muted">
              Manage tests, lessons, users, games, events, and shop promos.
            </p>
          </div>
        </div>

        <Link href="/admin/support">
          <KumiButton variant="outline" size="sm">
            <Inbox className="w-4 h-4 mr-1.5" /> Support Inbox
          </KumiButton>
        </Link>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`px-4 py-2.5 rounded-2xl font-extrabold text-sm flex items-center gap-2 transition-all border-2 ${
                active
                  ? "bg-kumi-blue text-white border-kumi-blue shadow-sm"
                  : "bg-white text-kumi-text border-black/10 hover:border-kumi-blue/40"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          );
        })}
      </div>

      {/* Active Tab View */}
      {activeTab === "tests" && <TestsTab />}
      {activeTab === "lessons" && <LessonsTab />}
      {activeTab === "users" && <UsersTab />}
      {activeTab === "games" && <GameItemAdmin />}
      {activeTab === "event" && <EventTab />}
      {activeTab === "shop" && <ShopTab />}
    </div>
  );
}
