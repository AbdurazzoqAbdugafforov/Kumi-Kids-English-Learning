"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { resolveAvatar, avatarUrl } from "@/lib/avatar";
import { xpProgress } from "@/lib/utils";
import { Star, LogOut } from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  hasAlert?: boolean;
};

type NavSection = {
  key: string;
  title: string;
  items: NavItem[];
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
  navItems: NavItem[];
}

export default function ModernSidebar({
  user,
  onLogout,
  navItems,
}: ModernSidebarProps) {
  const pathname = usePathname();
  const { current, needed, percent } = xpProgress(user.xp);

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

  const mobileNavItems = navItems;

  const corePaths = [
    "/dashboard",
    "/lessons",
    "/tests",
    "/analytics",
    "/games",
    "/videos",
  ];
  const extraPaths = [
    "/seasonal-event",
    "/avatar-shop",
    "/leaderboard",
    "/support",
    "/profile",
  ];
  const adminPaths = ["/dashboard/admin", "/dashboard/admin/support"];

  const coreItems = corePaths
    .map((path) => navItems.find((item) => item.href === path))
    .filter((item): item is NavItem => Boolean(item));

  const extraItems = extraPaths
    .map((path) => navItems.find((item) => item.href === path))
    .filter((item): item is NavItem => Boolean(item));

  const adminItems = adminPaths
    .map((path) => navItems.find((item) => item.href === path))
    .filter((item): item is NavItem => Boolean(item));

  const navSections: NavSection[] = [
    { key: "core", title: "Main", items: coreItems },
    { key: "extra", title: "Extras", items: extraItems },
    { key: "admin", title: "Admin", items: adminItems },
  ].filter((section) => section.items.length > 0);

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 h-screen bg-white border-r border-yellow-100 shadow-sm p-4 gap-3 fixed top-0 left-0 z-40">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-2 px-1">
          <Image
            src="/kumi-kids-children.svg"
            alt="KUMI KIDS children"
            width={44}
            height={44}
            className="h-11 w-11 rounded-xl border border-yellow-200 bg-white p-1"
            unoptimized
          />
          <span className="text-[30px] font-extrabold bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent leading-none">
            KUMI KIDS
          </span>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3 rounded-2xl p-3 border border-yellow-200/80 bg-gradient-to-r from-yellow-50 to-white">
          <div className="relative">
            <Image
              src={avatarSrc}
              alt={user.name}
              width={48}
              height={48}
              className="rounded-full border-2 border-yellow-300 shadow-sm"
              unoptimized
            />
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-yellow-100">
              <span className="text-[10px] bg-yellow-400 text-white rounded-full px-2 py-0.5 font-bold leading-none">
                Lv {user.level}
              </span>
            </div>
          </div>
          <div>
            <p className="font-extrabold text-yellow-900 truncate text-base leading-tight">
              {user.name}
            </p>
            <p className="text-[11px] text-yellow-700 capitalize">
              {user.role}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-yellow-100 bg-white px-3 py-2.5 mb-1">
          <div className="flex items-center justify-between text-xs font-bold text-kumi-muted">
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-kumi-yellow text-kumi-yellow" />
              {current} / {needed} XP
            </span>
            <span>Lv {user.level}</span>
          </div>
          <div className="mt-1.5 h-2 rounded-full bg-black/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-kumi-yellow to-kumi-blue"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <nav className="flex-1 min-h-0 flex flex-col gap-3 overflow-y-auto pr-2 pb-4">
          {navSections.map((section) => (
            <div key={section.key} className="space-y-1">
              <p className="px-2 text-[11px] font-extrabold uppercase tracking-wider text-yellow-700/80">
                {section.title}
              </p>
              {section.items.map(
                ({ href, label, icon: Icon, hasAlert }, idx) => {
                  const active =
                    pathname === href || pathname?.startsWith(href + "/");
                  const colorClass = bubbleColors[idx % bubbleColors.length];
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl font-bold text-[15px] transition-all transform border ${
                        active
                          ? "bg-yellow-200/60 border-yellow-300"
                          : "border-transparent hover:border-yellow-200 hover:bg-yellow-50"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 flex items-center justify-center rounded-xl ${colorClass} flex-shrink-0`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="inline-flex items-center gap-1.5">
                        <span
                          className={`text-yellow-900 ${active ? "text-base" : "text-[15px]"}`}
                        >
                          {label}
                        </span>
                        {hasAlert && (
                          <span className="inline-block w-2.5 h-2.5 rounded-full bg-kumi-coral" />
                        )}
                      </div>
                    </Link>
                  );
                },
              )}
            </div>
          ))}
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
          {mobileNavItems.map(({ href, label, icon: Icon, hasAlert }, idx) => {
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
                {hasAlert && (
                  <span className="inline-block w-2 h-2 rounded-full bg-kumi-coral" />
                )}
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
