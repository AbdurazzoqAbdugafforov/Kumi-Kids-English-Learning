const STORAGE_KEY_PREFIX = "kumi-completed-lessons";

export function getCompletedLessonIds(userId?: string): string[] {
  if (typeof window === "undefined") return [];
  const key = `${STORAGE_KEY_PREFIX}-${userId || "guest"}`;
  const raw = window.localStorage.getItem(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function markLessonCompleted(lessonId: string, userId?: string): string[] {
  if (typeof window === "undefined") return [];
  const key = `${STORAGE_KEY_PREFIX}-${userId || "guest"}`;
  const current = getCompletedLessonIds(userId);
  if (current.includes(lessonId)) return current;
  const updated = [...current, lessonId];
  window.localStorage.setItem(key, JSON.stringify(updated));
  return updated;
}
