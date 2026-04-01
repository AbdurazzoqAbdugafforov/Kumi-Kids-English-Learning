"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { resolveAvatar, avatarUrl } from "@/lib/avatar";
import { XPBar } from "@/components/ui/XPBar";
import {
  GraduationCap,
  BookOpen,
  BarChart2,
  Gamepad2,
  Trophy,
  Sparkles,
  Crown,
  LogOut,
  UserCircle,
} from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

type UserType = {
  name: string;
  role: string;
  avatar?: string;
  xp: number;
  level: number;
};

interface ModernSidebarProps {
  user: UserType;
  onLogout: () => void;
  onToggleMode: () => void;
  isParentsMode: boolean;
  navItems: NavItem[];
}

export default function ModernSidebar({
  user,
  onLogout,
  onToggleMode,
  isParentsMode,
  navItems,
}: ModernSidebarProps) {
  const pathname = usePathname();

  const avatarSrc =
    resolveAvatar(user.avatar ?? "") ?? avatarUrl(user.name ?? "Kid");

  const bubbleColors = [
    "bg-yellow-100 text-yellow-700",
    "bg-pink-100 text-pink-700",
    "bg-green-100 text-green-700",
    "bg-blue-100 text-blue-700",
    "bg-purple-100 text-purple-700",
    "bg-amber-100 text-amber-700",
    "bg-emerald-100 text-emerald-700",
    "bg-cyan-100 text-cyan-700",
    "bg-rose-100 text-rose-700",
  ];

  const mobileNavItems = navItems.slice(0, 6);

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 h-screen bg-gradient-to-b from-yellow-50 via-amber-50/60 to-white border-r-2 border-yellow-100 shadow-xl p-5 gap-4 fixed top-0 left-0 z-40">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-4">
          <Image
            src="/kumi-kids-children.svg"
            alt="KUMI KIDS children"
            width={48}
            height={48}
            className="h-12 w-12 rounded-xl border border-yellow-200 bg-white p-1"
            unoptimized
          />
          <span className="text-2xl font-extrabold bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
            KUMI KIDS
          </span>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3 bg-gradient-to-br from-yellow-100 via-yellow-50 to-white rounded-3xl p-3.5 mb-2 shadow-[0_12px_30px_rgba(234,179,8,0.25)] border border-yellow-200/70 relative">
          <div className="relative">
            <Image
              src={avatarSrc}
              alt={user.name}
              width={56}
              height={56}
              className="rounded-full border-4 border-yellow-300 shadow-sm ring-2 ring-white/80"
              unoptimized
            />
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-md">
              <span className="text-xs bg-yellow-400 text-white rounded-full px-2.5 py-0.5 font-bold shadow-sm">
                Lv {user.level}
              </span>
            </div>
          </div>
          <div>
            <p className="font-extrabold text-yellow-900 truncate text-lg leading-tight">
              {user.name}
            </p>
            <p className="text-xs text-yellow-700 capitalize">{user.role}</p>
          </div>
        </div>

        <div className="px-1 mb-2">
          <XPBar xp={user.xp} level={user.level} />
        </div>

        <button
          onClick={onToggleMode}
          className={`mb-2 px-3 py-2 rounded-full border-2 text-sm font-bold transition-all duration-150 shadow-sm ${
            isParentsMode
              ? "bg-gradient-to-r from-blue-100 to-blue-50 border-blue-400 text-blue-700"
              : "bg-gradient-to-r from-yellow-100 to-yellow-50 border-yellow-400 text-yellow-800"
          }`}
        >
          {isParentsMode ? "Parents Mode: ON" : "Parents Mode: OFF (Kids)"}
        </button>

        <nav className="flex-1 min-h-0 flex flex-col gap-1 overflow-y-auto pr-2 pb-4">
          {navItems.map(({ href, label, icon: Icon }, idx) => {
            const active =
              pathname === href || pathname?.startsWith(href + "/");
            const colorClass = bubbleColors[idx % bubbleColors.length];
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-base transition-all transform ${
                  active
                    ? "bg-yellow-300/40 scale-100 shadow-inner"
                    : "hover:-translate-y-0.5 hover:shadow-md"
                }`}
              >
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-xl ${colorClass} flex-shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className={`text-yellow-900 ${active ? "text-lg" : "text-base"}`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto">
          <button
            onClick={onLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-yellow-700 hover:bg-yellow-200 transition-all w-full"
          >
            <LogOut className="w-5 h-5" /> Log Out
          </button>
        </div>
      </aside>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t-2 border-yellow-100 bg-gradient-to-r from-yellow-50 via-amber-50/70 to-white px-2 py-2 shadow-2xl">
        <nav className="flex items-center gap-2 overflow-x-auto pb-1">
          {mobileNavItems.map(({ href, label, icon: Icon }, idx) => {
            const active =
              pathname === href || pathname?.startsWith(href + "/");
            const colorClass = bubbleColors[idx % bubbleColors.length];
            return (
              <Link
                key={href}
                href={href}
                className={`min-w-[86px] flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-xl border transition-all ${
                  active
                    ? "bg-yellow-200/80 border-yellow-300"
                    : "bg-white/90 border-yellow-100"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClass}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] leading-tight text-yellow-900 text-center line-clamp-1">
                  {label.split(" ")[0]}
                </span>
              </Link>
            );
          })}
          <button
            onClick={onLogout}
            className="min-w-[86px] flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-xl border border-yellow-100 bg-white/90 text-yellow-700"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-rose-100 text-rose-700">
              <LogOut className="w-4 h-4" />
            </div>
            <span className="text-[11px] leading-tight">Logout</span>
          </button>
        </nav>
      </div>
    </>
  );
}
