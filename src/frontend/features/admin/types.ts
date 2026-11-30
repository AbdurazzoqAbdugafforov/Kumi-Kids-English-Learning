export interface AdminTestQuestion {
  _id?: string;
  id?: string;
  type: "multiple_choice" | "picture_matching";
  question: string;
  imageUrl?: string;
  options: string[];
  answer: string;
  points: number;
}

export interface AdminTestSummary {
  _id: string;
  title: string;
  description?: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  isPublished: boolean;
  timeLimit: number;
  questions: AdminTestQuestion[];
  createdAt: string;
}

export interface AdminLessonSummary {
  _id?: string;
  day: number;
  title: string;
  emoji: string;
  goal: string;
  category: "Vocabulary" | "Grammar" | "Reading" | "Numbers" | "Alphabet";
  group: string;
  isPublished: boolean;
  words: Array<{ english: string; uzbek: string }>;
  readingPassage: string;
  readingQuestions: Array<{
    id?: number;
    prompt?: string;
    q?: string;
    options: string[];
    answer: string;
  }>;
  grammarTitle: string;
  grammarRule: string;
  grammarExamples: string[];
  grammarExercises: Array<{
    id?: number;
    prompt: string;
    options: string[];
    answer: string;
  }>;
  practice?: Array<{
    id?: number;
    prompt: string;
    options: string[];
    answer: string;
  }>;
}

export interface AdminUserSummary {
  _id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  plan?: "free" | "pro" | "premium";
  xp: number;
  level: number;
  streak: number;
  coins?: number;
  createdAt: string;
}

export interface AdminEventConfig {
  _id: string;
  eventId: string;
  title: string;
  mission: string;
  rewardXp: number;
  rewardCoins: number;
  startsAt: string;
  endsAt: string;
  requirements: {
    weeklySessions: number;
    minAverageScore: number;
  };
  isActive: boolean;
}

export interface AdminShopPromo {
  featuredId: string;
  discountPercent: number;
  endsAt: string;
  isActive: boolean;
}

export interface AdminShopItem {
  id: string;
  name: string;
  price: number;
}

export function formatDateInput(
  value?: string | Date | null,
  includeTime = true,
): string {
  if (!value) return "";
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  const datePart = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  if (!includeTime) return datePart;
  return `${datePart}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
