"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import { useDisplayMode } from "@/components/providers/DisplayModeProvider";
import ModernSidebar from "./ModernSidebar";
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  BarChart2,
  Gamepad2,
  Video,
  Sparkles,
  Crown,
  Trophy,
  UserCircle,
  MessageSquare,
  Inbox,
} from "lucide-react";

export function DashboardNav() {
  const { user, logout } = useAuth();
  const { isParentsMode, toggleMode } = useDisplayMode();
  const pathname = usePathname();
  const [supportUnreadCount, setSupportUnreadCount] = useState(0);

  const loadUnreadSupport = useCallback(async () => {
    if (!user || user.role === "admin") {
      setSupportUnreadCount(0);
      return;
    }

    try {
      const res = await fetch("/api/support", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        setSupportUnreadCount(0);
        return;
      }
      const items = (json.data?.messages ?? []) as Array<{
        reply?: string;
        replyReadAt?: string;
      }>;
      const unread = items.filter(
        (item) => Boolean(item.reply) && !item.replyReadAt,
      ).length;
      setSupportUnreadCount(unread);
    } catch {
      setSupportUnreadCount(0);
    }
  }, [user?.id, user?.role]);

  useEffect(() => {
    void loadUnreadSupport();
  }, [loadUnreadSupport, pathname]);

  useEffect(() => {
    if (!user || user.role === "admin") return;

    const interval = window.setInterval(() => {
      void loadUnreadSupport();
    }, 15000);

    return () => {
      window.clearInterval(interval);
    };
  }, [loadUnreadSupport, user]);

  useEffect(() => {
    const onReplyRead = () => {
      void loadUnreadSupport();
    };

    if (typeof window !== "undefined") {
      window.addEventListener("support-reply-read", onReplyRead);
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("support-reply-read", onReplyRead);
      }
    };
  }, [loadUnreadSupport]);

  if (!user) return null;

  // Nav items for the new sidebar
  let navItems = isParentsMode
    ? [
        { href: "/dashboard", label: "Home", icon: LayoutDashboard },
        { href: "/lessons", label: "Lessons", icon: GraduationCap },
        { href: "/tests", label: "Tests", icon: BookOpen },
        { href: "/analytics", label: "Progress", icon: BarChart2 },
        { href: "/games", label: "Games", icon: Gamepad2 },
        { href: "/videos", label: "Videos", icon: Video },
        { href: "/seasonal-event", label: "Seasonal Event", icon: Sparkles },
        { href: "/avatar-shop", label: "Avatar Shop", icon: Crown },
        { href: "/leaderboard", label: "Champions", icon: Trophy },
        {
          href: "/support",
          label: "Support",
          icon: MessageSquare,
          hasAlert: user.role !== "admin" && supportUnreadCount > 0,
        },
        { href: "/profile", label: "Profile", icon: UserCircle },
      ]
    : [
        { href: "/dashboard", label: "Home 🏠", icon: LayoutDashboard },
        { href: "/lessons", label: "Learn 📚", icon: GraduationCap },
        { href: "/tests", label: "Quiz Time 📝", icon: BookOpen },
        { href: "/analytics", label: "My Stars ⭐️", icon: BarChart2 },
        { href: "/games", label: "Fun Games 🎮", icon: Gamepad2 },
        { href: "/videos", label: "Videos", icon: Video },
        { href: "/seasonal-event", label: "Season Event 🌟", icon: Sparkles },
        { href: "/avatar-shop", label: "Avatar Shop 👑", icon: Crown },
        { href: "/leaderboard", label: "Winners 🏆", icon: Trophy },
        {
          href: "/support",
          label: "Help 💬",
          icon: MessageSquare,
          hasAlert: user.role !== "admin" && supportUnreadCount > 0,
        },
        { href: "/profile", label: "My Avatar 🐧", icon: UserCircle },
      ];

  // Add Admin Panel link only for admin users
  if (user.role === "admin") {
    navItems = [
      ...navItems,
      {
        href: "/dashboard/admin",
        label: "Admin Panel 🛠️",
        icon: LayoutDashboard,
      },
      {
        href: "/dashboard/admin/support",
        label: "Support Inbox 📥",
        icon: Inbox,
      },
    ];
  }
  return (
    <ModernSidebar
      user={user}
      onLogout={logout}
      onToggleMode={toggleMode}
      isParentsMode={isParentsMode}
      navItems={navItems}
    />
  );
}
