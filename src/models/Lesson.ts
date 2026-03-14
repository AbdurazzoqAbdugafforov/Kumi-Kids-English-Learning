import mongoose, { Document, Schema } from "mongoose";

export interface ILessonWord {
  english: string;
  uzbek: string;
}

export interface ILessonQuestion {
  prompt: string;
  options: string[];
  answer: string;
}

export interface ILesson extends Document {
  day: number;
  title: string;
  emoji: string;
  goal: string;
  category: "Vocabulary" | "Grammar" | "Reading" | "Numbers" | "Alphabet";
  group: string;
  words: ILessonWord[];
  readingPassage: string;
  readingQuestions: ILessonQuestion[];
  grammarTitle: string;
  grammarRule: string;
  grammarExamples: string[];
  grammarExercises: ILessonQuestion[];
  practice: ILessonQuestion[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const QuestionSchema = new Schema<ILessonQuestion>({
  prompt: { type: String, required: true },
  options: [{ type: String }],
  answer: { type: String, required: true },
});

const WordSchema = new Schema<ILessonWord>({
  english: { type: String, required: true },
  uzbek: { type: String, required: true },
});

const LessonSchema = new Schema<ILesson>(
  {
    day: { type: Number, required: true },
    title: { type: String, required: true },
    emoji: { type: String, default: "📚" },
    goal: { type: String, default: "" },
    category: {
      type: String,
      enum: ["Vocabulary", "Grammar", "Reading", "Numbers", "Alphabet"],
      default: "Vocabulary",
    },
    group: { type: String, default: "Custom" },
    words: { type: [WordSchema], default: [] },
    readingPassage: { type: String, default: "" },
    readingQuestions: { type: [QuestionSchema], default: [] },
    grammarTitle: { type: String, default: "" },
    grammarRule: { type: String, default: "" },
    grammarExamples: { type: [String], default: [] },
    grammarExercises: { type: [QuestionSchema], default: [] },
    practice: { type: [QuestionSchema], default: [] },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Lesson =
  (mongoose.models.Lesson as mongoose.Model<ILesson>) ||
  mongoose.model<ILesson>("Lesson", LessonSchema);
