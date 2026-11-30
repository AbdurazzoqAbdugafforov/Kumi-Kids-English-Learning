/**
 * Shared daily streak update helper used across email login and Google OAuth.
 */
export function computeUpdatedStreak(
  currentStreak: number,
  lastActiveDate: Date | null | undefined,
  now = new Date(),
): number {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  if (!lastActiveDate) {
    return 1;
  }

  const lastActive = new Date(lastActiveDate);
  lastActive.setHours(0, 0, 0, 0);
  const diffDays = Math.round(
    (today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays === 1) return currentStreak + 1;
  if (diffDays > 1) return 1;
  return Math.max(1, currentStreak);
}
