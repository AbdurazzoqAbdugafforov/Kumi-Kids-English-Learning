"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  BarChart2,
  Gamepad2,
  Trophy,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  UserCircle,
  Sparkles,
  Crown,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/providers/AuthProvider";
import { XPBar } from "@/components/ui/XPBar";
import { resolveAvatar } from "@/lib/avatar";
import { useDisplayMode } from "@/components/providers/DisplayModeProvider";

type NavItem = { href: string; label: string; icon: LucideIcon };

const parentsNavItems: NavItem[] = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/lessons", label: "Lessons", icon: GraduationCap },
  { href: "/tests", label: "Tests", icon: BookOpen },
  { href: "/analytics", label: "Progress", icon: BarChart2 },
  { href: "/games", label: "Games", icon: Gamepad2 },
  { href: "/seasonal-event", label: "Seasonal Event", icon: Sparkles },
  { href: "/avatar-shop", label: "Avatar Shop", icon: Crown },
  { href: "/leaderboard", label: "Champions", icon: Trophy },
  { href: "/profile", label: "Profile", icon: UserCircle },
];

const kidsNavItems: NavItem[] = [
  { href: "/dashboard", label: "Home 🏠", icon: LayoutDashboard },
  { href: "/lessons", label: "Learn 📚", icon: GraduationCap },
  { href: "/tests", label: "Quiz Time 📝", icon: BookOpen },
  { href: "/analytics", label: "My Stars ⭐", icon: BarChart2 },
  { href: "/games", label: "Fun Games 🎮", icon: Gamepad2 },
  { href: "/seasonal-event", label: "Season Event 🌟", icon: Sparkles },
  { href: "/avatar-shop", label: "Avatar Shop 👑", icon: Crown },
  { href: "/leaderboard", label: "Winners 🏆", icon: Trophy },
  { href: "/profile", label: "My Avatar 🐧", icon: UserCircle },
];

const adminItems: NavItem[] = [
  { href: "/admin", label: "Admin Panel", icon: ShieldCheck },
];

export function DashboardNav() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { isParentsMode, toggleMode } = useDisplayMode();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const navItems = isParentsMode ? parentsNavItems : kidsNavItems;
  const allItems =
    user.role === "admin" ? [...navItems, ...adminItems] : navItems;
  const avatarSrc = resolveAvatar(user.avatar ?? "");

  const NavLink = ({ href, label, icon: Icon }: NavItem) => {
    const active = pathname === href || pathname.startsWith(href + "/");
    return (
      <Link
        href={href}
        onClick={() => setOpen(false)}
        className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-base",
          "transition-all duration-150",
          active
            ? "bg-kumi-yellow text-kumi-text shadow-kumi-sm border-b-2 border-kumi-yellow-dark"
            : "text-kumi-muted hover:bg-kumi-yellow/20 hover:text-kumi-text",
        )}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        {label}
      </Link>
    );
  };

  const sidebar = (
    <div className="flex flex-col h-full p-4 gap-2">
      {/* Brand */}
      <div className="flex items-center gap-3 px-2 py-4 mb-2">
        <Image
          src="/kumi-kids-children.svg"
          alt="KUMI KIDS children"
          width={48}
          height={48}
          className="h-12 w-12 rounded-xl border border-black/10 bg-white p-1"
          unoptimized
        />
        <span className="text-xl font-black kumi-gradient-text">KUMI KIDS</span>
      </div>

      {/* User info */}
      <div className="flex items-center gap-3 bg-kumi-yellow/10 rounded-2xl p-3 mb-2">
        {avatarSrc ? (
          <Image
            src={avatarSrc}
            alt={user.name}
            width={40}
            height={40}
            className="rounded-full border-2 border-kumi-yellow"
            unoptimized
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-kumi-yellow flex items-center justify-center font-extrabold text-lg">
            {user.name[0].toUpperCase()}
          </div>
        )}
        <div className="overflow-hidden">
          <p className="font-extrabold text-kumi-text truncate">{user.name}</p>
          <p className="text-xs text-kumi-muted capitalize">{user.role}</p>
        </div>
      </div>

      {/* XP Bar */}
      <div className="px-1 mb-3">
        <XPBar xp={user.xp} level={user.level} />
      </div>

      {/* Parents mode toggle */}
      <button
        onClick={toggleMode}
        className={cn(
          "mx-1 mb-3 px-3 py-2 rounded-2xl border-2 text-sm font-extrabold transition-all duration-150",
          isParentsMode
            ? "bg-kumi-blue/20 border-kumi-blue text-kumi-blue-dark"
            : "bg-kumi-yellow/20 border-kumi-yellow text-kumi-text",
        )}
      >
        {isParentsMode ? "Parents Mode: ON" : "Parents Mode: OFF (Kids)"}
      </button>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto space-y-1 pb-2 pr-1">
        {allItems.map((item) => (
          <NavLink key={item.href} {...item} />
        ))}
      </nav>

      {/* Logout */}
      <button
        onClick={() => logout()}
        className="flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-kumi-muted hover:bg-kumi-coral/20 hover:text-kumi-coral transition-all duration-150 w-full text-left mt-2"
      >
        <LogOut className="w-5 h-5" />
        Log Out
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 h-screen bg-white border-r-2 border-black/5 shadow-kumi-card fixed top-0 left-0 z-30">
        {sidebar}
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-white border-b-2 border-black/5 flex items-center justify-between px-4 h-16 shadow-kumi-card">
        <div className="flex items-center gap-2">
          <Image
            src="/kumi-kids-children.svg"
            alt="KUMI KIDS children"
            width={34}
            height={34}
            className="h-8 w-8 rounded-lg border border-black/10 bg-white p-0.5"
            unoptimized
          />
          <span className="text-xl font-black kumi-gradient-text">
            KUMI KIDS
          </span>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="p-2 rounded-2xl hover:bg-kumi-yellow/20"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/40"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={cn(
          "lg:hidden fixed top-0 left-0 h-full w-72 bg-white z-40 shadow-2xl transform transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="pt-16">{sidebar}</div>
      </aside>
    </>
  );
}
