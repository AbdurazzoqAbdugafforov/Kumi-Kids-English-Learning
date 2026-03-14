import mongoose, { Document, Model, Schema } from "mongoose";

// ─── Types ─────────────────────────────────────────────────────────────────────
export interface IQuestion {
  _id: mongoose.Types.ObjectId;
  type: "multiple_choice" | "picture_matching";
  question: string;
  imageUrl?: string;
  options: string[];
  answer: string;
  points: number;
}

export interface ITest extends Document {
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  questions: IQuestion[];
  timeLimit: number; // in seconds
  isPublished: boolean;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Sub-Schema: Question ─────────────────────────────────────────────────────
const QuestionSchema = new Schema<IQuestion>({
  type: {
    type: String,
    enum: ["multiple_choice", "picture_matching"],
    required: true,
  },
  question: {
    type: String,
    required: [true, "Question text is required"],
    trim: true,
  },
  imageUrl: {
    type: String,
  },
  options: {
    type: [String],
    required: true,
    validate: {
      validator: (arr: string[]) => arr.length >= 2 && arr.length <= 6,
      message: "Questions must have between 2 and 6 options",
    },
  },
  answer: {
    type: String,
    required: [true, "Correct answer is required"],
  },
  points: {
    type: Number,
    default: 10,
    min: 1,
  },
});

// ─── Main Schema ──────────────────────────────────────────────────────────────
const TestSchema = new Schema<ITest>(
  {
    title: {
      type: String,
      required: [true, "Test title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: [true, "Difficulty is required"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    questions: {
      type: [QuestionSchema],
      required: true,
      validate: {
        validator: (arr: IQuestion[]) => arr.length >= 1,
        message: "At least 1 question is required",
      },
    },
    timeLimit: {
      type: Number,
      default: 300, // 5 minutes
      min: [30, "Time limit must be at least 30 seconds"],
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

// Indexes
TestSchema.index({ category: 1 });
TestSchema.index({ difficulty: 1 });
TestSchema.index({ isPublished: 1 });

// ─── Model ─────────────────────────────────────────────────────────────────────
const Test: Model<ITest> =
  mongoose.models.Test || mongoose.model<ITest>("Test", TestSchema);

export default Test;
