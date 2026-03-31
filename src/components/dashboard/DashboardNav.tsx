"use client";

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
} from "lucide-react";

export function DashboardNav() {
  const { user, logout } = useAuth();
  const { isParentsMode, toggleMode } = useDisplayMode();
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
        { href: "/profile", label: "My Avatar 🐧", icon: UserCircle },
      ];

  // Add Admin Panel link only for admin users
  if (user.role === "admin") {
    navItems = [
      {
        href: "/dashboard/admin",
        label: "Admin Panel 🛠️",
        icon: LayoutDashboard,
      },
      ...navItems,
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




