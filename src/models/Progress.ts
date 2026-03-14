import mongoose, { Document, Model, Schema } from "mongoose";

// ─── Types ─────────────────────────────────────────────────────────────────────
export interface IAnswerRecord {
  questionId: mongoose.Types.ObjectId;
  selected: string;
  correct: boolean;
}

export interface IProgress extends Document {
  userId: mongoose.Types.ObjectId;
  testId: mongoose.Types.ObjectId;
  score: number; // 0–100
  timeSpent: number; // seconds
  answers: IAnswerRecord[];
  xpEarned: number;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ────────────────────────────────────────────────────────────────────
const AnswerRecordSchema = new Schema<IAnswerRecord>(
  {
    questionId: { type: Schema.Types.ObjectId, required: true },
    selected: { type: String, required: true },
    correct: { type: Boolean, required: true },
  },
  { _id: false },
);

const ProgressSchema = new Schema<IProgress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    testId: {
      type: Schema.Types.ObjectId,
      ref: "Test",
      required: true,
      index: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    timeSpent: {
      type: Number,
      default: 0,
      min: 0,
    },
    answers: {
      type: [AnswerRecordSchema],
    },
    xpEarned: {
      type: Number,
      default: 0,
      min: 0,
    },
    date: {
      type: Date,
      default: () => new Date(),
    },
  },
  { timestamps: true },
);

// Compound index for looking up a user's progress on a test
ProgressSchema.index({ userId: 1, testId: 1 });
// For analytics queries ordered by date
ProgressSchema.index({ userId: 1, date: -1 });

// ─── Model ─────────────────────────────────────────────────────────────────────
const Progress: Model<IProgress> =
  mongoose.models.Progress ||
  mongoose.model<IProgress>("Progress", ProgressSchema);

export default Progress;
