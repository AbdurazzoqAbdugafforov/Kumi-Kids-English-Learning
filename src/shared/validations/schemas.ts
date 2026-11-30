import { z } from "zod";
import { ALLOWED_EMAIL_DOMAIN, isAllowedEmail } from "@/shared/constants/auth";

// ─── Auth ──────────────────────────────────────────────────────────────────────
export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50),
  email: z
    .string()
    .email("Invalid email address")
    .transform((value) => value.trim().toLowerCase())
    .refine((value) => isAllowedEmail(value), {
      message:
        ALLOWED_EMAIL_DOMAIN === "@gmail.com"
          ? "Only Gmail addresses are allowed"
          : `Email must end with ${ALLOWED_EMAIL_DOMAIN}`,
    }),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export const loginSchema = z.object({
  email: z
    .string()
    .email("Invalid email address")
    .transform((value) => value.trim().toLowerCase()),
  password: z.string().min(1, "Password is required"),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters")
      .regex(/[A-Z]/, "New password must contain at least one uppercase letter")
      .regex(/[0-9]/, "New password must contain at least one number"),
    confirmPassword: z.string().min(1, "Confirm password is required"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// ─── Question ─────────────────────────────────────────────────────────────────
const questionSchema = z.object({
  type: z.enum(["multiple_choice", "picture_matching"]),
  question: z.string().min(1, "Question text is required"),
  imageUrl: z.string().url().optional(),
  options: z.array(z.string()).min(2, "At least 2 options required").max(6),
  answer: z.string().min(1, "Answer is required"),
  points: z.number().int().positive().default(10),
});

// ─── Test ─────────────────────────────────────────────────────────────────────
export const createTestSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().max(500).optional(),
  difficulty: z.enum(["easy", "medium", "hard"]),
  category: z.string().min(1, "Category is required"),
  questions: z.array(questionSchema).min(1, "At least 1 question required"),
  timeLimit: z.number().int().min(30, "Time limit must be at least 30 seconds").default(300), // seconds
  isPublished: z.boolean().default(false),
});

export const updateTestSchema = createTestSchema.partial();

// ─── Progress ─────────────────────────────────────────────────────────────────
export const submitProgressSchema = z.object({
  testId: z.string().min(1),
  score: z.number().min(0).max(100),
  timeSpent: z.number().int().nonnegative(), // seconds
  answers: z.array(
    z.object({
      questionId: z.string(),
      selected: z.string(),
      correct: z.boolean(),
    }),
  ),
});

export const gameConfigSchema = z.object({
  rotationSize: z.number().int().min(3).max(20),
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        enabled: z.boolean(),
        weight: z.number().int().min(1).max(10),
      }),
    )
    .min(1),
});

// ─── Exported Types ───────────────────────────────────────────────────────────
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type CreateTestInput = z.infer<typeof createTestSchema>;
export type UpdateTestInput = z.infer<typeof updateTestSchema>;
export type SubmitProgressInput = z.infer<typeof submitProgressSchema>;
export type GameConfigInput = z.infer<typeof gameConfigSchema>;
