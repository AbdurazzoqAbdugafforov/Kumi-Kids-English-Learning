import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function shuffleArray<T>(items: T[]): T[] {
  const next = [...items];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }

  return next;
}

/**
 * Calculate level from total XP.
 * Each level requires 100 * level XP to advance.
 * Level 1: 0–100 XP, Level 2: 101–300 XP, Level 3: 301–600 XP …
 */
export function calculateLevel(xp: number): number {
  let level = 1;
  let required = 0;
  while (xp >= required + level * 100) {
    required += level * 100;
    level++;
  }
  return level;
}

/**
 * XP progress within the current level (0–100 %).
 */
export function xpProgress(xp: number): {
  current: number;
  needed: number;
  percent: number;
} {
  let level = 1;
  let required = 0;
  while (xp >= required + level * 100) {
    required += level * 100;
    level++;
  }
  const needed = level * 100;
  const current = xp - required;
  const percent = Math.round((current / needed) * 100);
  return { current, needed, percent };
}

/**
 * XP reward for a test score.
 */
export function xpForScore(
  score: number,
  difficulty: "easy" | "medium" | "hard",
): number {
  const multiplier = { easy: 1, medium: 1.5, hard: 2 };
  return Math.round((score / 10) * multiplier[difficulty]);
}

/**
 * Format seconds to mm:ss string.
 */
export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

/**
 * Determine streak bonus multiplier.
 */
export function streakMultiplier(streak: number): number {
  if (streak >= 30) return 2.0;
  if (streak >= 14) return 1.75;
  if (streak >= 7) return 1.5;
  if (streak >= 3) return 1.25;
  return 1.0;
}

/**
 * Get avatar URL from DiceBear API.
 */
export function getAvatarUrl(seed: string, style = "adventurer"): string {
  return `https://api.dicebear.com/9.x/${style}/svg?seed=${encodeURIComponent(seed)}&backgroundColor=b6e3f4,c0aede,d1d4f9`;
}

/**
 * Truncate long text.
 */
export function truncate(text: string, maxLength: number): string {
  return text.length > maxLength ? `${text.slice(0, maxLength)}…` : text;
}
