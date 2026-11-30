/**
 * Daily lesson limits by subscription plan
 */
export const LESSON_LIMITS = {
  free: 3,
  pro: 10,
  premium: Infinity, // unlimited
} as const;

/**
 * Get today's date key (YYYY-MM-DD format)
 */
export function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/**
 * Get daily limit for a subscription plan
 */
export function getLessonLimit(plan: "free" | "pro" | "premium"): number {
  return LESSON_LIMITS[plan] || LESSON_LIMITS.free;
}

/**
 * Get lessons completed today from localStorage
 */
export function getTodayLessonsCompleted(userId: string): string[] {
  if (typeof window === "undefined") return [];
  const key = `kumi-lessons-completed-${userId}-${getTodayKey()}`;
  const stored = window.localStorage.getItem(key);
  if (!stored) return [];
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Record a lesson as completed today
 */
export function recordLessonCompleted(userId: string, lessonId: string): void {
  if (typeof window === "undefined") return;
  const key = `kumi-lessons-completed-${userId}-${getTodayKey()}`;
  const completed = getTodayLessonsCompleted(userId);
  if (!completed.includes(lessonId)) {
    completed.push(lessonId);
    window.localStorage.setItem(key, JSON.stringify(completed));
  }
}

/**
 * Check if user has reached their daily lesson limit
 */
export function hasReachedDailyLimit(
  userId: string,
  plan: "free" | "pro" | "premium",
): boolean {
  const limit = getLessonLimit(plan);
  if (limit === Infinity) return false; // unlimited
  const completed = getTodayLessonsCompleted(userId);
  return completed.length >= limit;
}

/**
 * Get remaining lessons for today
 */
export function getRemainingLessons(
  userId: string,
  plan: "free" | "pro" | "premium",
): number {
  const limit = getLessonLimit(plan);
  if (limit === Infinity) return Infinity;
  const completed = getTodayLessonsCompleted(userId);
  return Math.max(0, limit - completed.length);
}
