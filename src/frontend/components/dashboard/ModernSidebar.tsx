"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { resolveAvatar, avatarUrl } from "@/shared/constants/avatar";
import { xpProgress } from "@/shared/utils/utils";
import { Star, LogOut, X } from "lucide-react";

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
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isFlowerSpinning, setIsFlowerSpinning] = React.useState(false);
  const spinTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const avatarSrc =
    resolveAvatar(user.avatar ?? "") ?? avatarUrl("Penguin");

  const bubbleColors = [
    "bg-kumi-blue/20 text-kumi-blue",
    "bg-kumi-yellow/20 text-kumi-yellow-dark",
    "bg-kumi-green/20 text-kumi-green-dark",
    "bg-kumi-purple/20 text-kumi-purple",
    "bg-kumi-coral/20 text-kumi-coral-dark",
    "bg-kumi-blue/20 text-kumi-blue",
    "bg-kumi-green/20 text-kumi-green-dark",
    "bg-kumi-yellow/20 text-kumi-yellow-dark",
    "bg-kumi-purple/20 text-kumi-purple",
  ];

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
    { key: "core", title: "Adventure Map", items: coreItems },
    { key: "extra", title: "Bonus Zone", items: extraItems },
    { key: "admin", title: "Captain Tools", items: adminItems },
  ].filter((section) => section.items.length > 0);

  const sectionEmoji: Record<string, string> = {
    core: "🧭",
    extra: "🎉",
    admin: "🛠️",
  };

  const onFlowerPress = () => {
    setIsFlowerSpinning(true);
    setIsSidebarOpen((prev) => !prev);
    if (spinTimeoutRef.current) {
      clearTimeout(spinTimeoutRef.current);
    }
    spinTimeoutRef.current = setTimeout(() => {
      setIsFlowerSpinning(false);
      spinTimeoutRef.current = null;
    }, 500);
  };

  React.useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    return () => {
      if (spinTimeoutRef.current) {
        clearTimeout(spinTimeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      {isSidebarOpen && (
        <button
          aria-label="Close sidebar overlay"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-kumi-text/30 backdrop-blur-[1px]"
        />
      )}

      <button
        aria-label="Open flower menu"
        onClick={onFlowerPress}
        className={`fixed left-4 bottom-5 z-50 flex items-center gap-2 rounded-full border-2 border-kumi-purple/35 bg-white/95 px-3 py-2 shadow-[0_8px_20px_rgba(206,147,216,0.35)] transition-transform duration-500 hover:scale-105 ${
          isFlowerSpinning ? "rotate-[360deg] scale-110" : "rotate-0"
        }`}
      >
        <span className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-kumi-blue/20 bg-white px-3 py-1 text-[10px] font-extrabold text-kumi-text shadow-[0_6px_14px_rgba(15,23,42,0.08)]">
          👇 Tap menu
        </span>
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-kumi-purple/20 bg-gradient-to-br from-white to-kumi-purple/10">
          <span className="absolute top-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-kumi-yellow/50" />
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-kumi-purple/45" />
          <span className="absolute left-1 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-kumi-green/45" />
          <span className="absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-kumi-blue/45" />
          <span className="relative z-10 text-lg leading-none">🌸</span>
        </span>
        <span className="mr-1 text-[12px] font-extrabold text-kumi-text">
          Menu
        </span>
      </button>

      <aside
        className={`fixed top-0 left-0 z-50 flex flex-col w-72 max-w-[90vw] h-screen rounded-r-[1.75rem] bg-gradient-to-b from-white via-kumi-blue/8 to-kumi-green/10 border-r border-y border-kumi-blue/20 shadow-[12px_0_40px_rgba(56,189,248,0.16)] p-4 gap-3 text-kumi-text transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="pointer-events-none absolute top-10 right-5 w-28 h-28 rounded-full bg-kumi-blue/15 blur-2xl" />
        <div className="pointer-events-none absolute bottom-20 left-4 w-24 h-24 rounded-full bg-kumi-purple/15 blur-2xl" />
        <div className="pointer-events-none absolute left-0 top-0 h-full w-2 bg-gradient-to-b from-kumi-yellow via-kumi-blue to-kumi-purple opacity-80" />
        {/* Brand */}
        <div className="flex items-center justify-between gap-2 mb-2 px-2 py-1.5 rounded-2xl border border-kumi-blue/20 bg-white/75 backdrop-blur-sm">
          <div className="flex items-center gap-3 min-w-0">
            <Image
              src="/kumi-kids-children.svg"
              alt="KUMI KIDS children"
              width={44}
              height={44}
              className="h-11 w-11 rounded-xl border border-yellow-200 bg-white p-1"
              unoptimized
            />
            <span className="text-[28px] font-extrabold bg-gradient-to-r from-kumi-yellow to-kumi-green bg-clip-text text-transparent leading-none whitespace-nowrap">
              KUMI KIDS
            </span>
          </div>
          <button
            aria-label="Close sidebar"
            onClick={() => setIsSidebarOpen(false)}
            className="h-8 w-8 rounded-full border border-kumi-blue/20 bg-white/90 flex items-center justify-center text-kumi-muted hover:text-kumi-text hover:bg-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-2xl border border-dashed border-kumi-yellow/35 bg-kumi-yellow/10 px-3 py-2 text-center shadow-sm">
          <p className="text-[11px] font-extrabold text-kumi-text">
            Your side menu is here ✨
          </p>
          <p className="text-[10px] font-medium text-kumi-muted">
            Use the flower button to show or hide it.
          </p>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3 rounded-2xl p-3 border border-kumi-blue/20 bg-white/80 backdrop-blur-sm shadow-[0_0_20px_rgba(56,189,248,0.12)]">
          <div className="relative">
            <Image
              src={avatarSrc}
              alt={user.name}
              width={48}
              height={48}
              className="rounded-full border-2 border-kumi-yellow shadow-sm"
              unoptimized
            />
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-kumi-yellow/40">
              <span className="text-[10px] bg-kumi-yellow text-kumi-text rounded-full px-2 py-0.5 font-bold leading-none">
                Lv {user.level}
              </span>
            </div>
          </div>
          <div>
            <p className="font-extrabold text-kumi-text truncate text-base leading-tight">
              {user.name}
            </p>
            <p className="text-[11px] text-kumi-muted capitalize">
              {user.role}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-kumi-blue/20 bg-white/80 backdrop-blur-sm px-3 py-2.5 mb-1">
          <div className="flex items-center justify-between text-xs font-bold text-kumi-muted">
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-kumi-yellow text-kumi-yellow" />
              {current} / {needed} XP
            </span>
            <span>Lv {user.level}</span>
          </div>
          <div className="mt-1.5 h-2 rounded-full bg-black/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-kumi-blue to-kumi-yellow"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <nav className="flex-1 min-h-0 flex flex-col gap-3 overflow-y-auto pr-1 pb-4">
          {navSections.map((section) => (
            <div
              key={section.key}
              className="space-y-1 rounded-2xl border border-kumi-blue/15 bg-white/45 p-2"
            >
              <p className="px-1 text-[11px] font-extrabold uppercase tracking-wider text-kumi-muted/80 inline-flex items-center gap-1.5">
                <span>{sectionEmoji[section.key] ?? "✨"}</span>
                <span>{section.title}</span>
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
                      className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-[15px] transition-all border ${
                        active
                          ? "bg-gradient-to-r from-kumi-blue/20 to-kumi-purple/20 border-kumi-blue/30 shadow-[0_0_10px_rgba(56,189,248,0.2)]"
                          : "border-transparent hover:border-kumi-blue/20 hover:bg-white/80"
                      }`}
                    >
                      <div className="relative w-9 h-9 flex-shrink-0">
                        <span
                          className={`absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-kumi-yellow/35 transition-all duration-300 ${active ? "scale-100" : "scale-0 group-hover:scale-100"}`}
                        />
                        <span
                          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-kumi-purple/30 transition-all duration-300 ${active ? "scale-100" : "scale-0 group-hover:scale-100"}`}
                        />
                        <span
                          className={`absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-kumi-green/30 transition-all duration-300 ${active ? "scale-100" : "scale-0 group-hover:scale-100"}`}
                        />
                        <span
                          className={`absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-kumi-blue/30 transition-all duration-300 ${active ? "scale-100" : "scale-0 group-hover:scale-100"}`}
                        />
                        <div
                          className={`relative z-10 w-9 h-9 flex items-center justify-center rounded-full ${colorClass}`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-1.5">
                        <span
                          className={`text-kumi-text ${active ? "text-base" : "text-[15px]"}`}
                        >
                          {label}
                        </span>
                        {hasAlert && (
                          <span className="inline-block w-2.5 h-2.5 rounded-full bg-kumi-coral shadow-[0_0_8px_rgba(251,113,133,0.8)]" />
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
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-kumi-coral hover:bg-kumi-coral/15 border border-kumi-coral/25 transition-all w-full bg-white/70"
          >
            <LogOut className="w-5 h-5" /> Bye For Now 👋
          </button>
        </div>
      </aside>
    </>
  );
}
