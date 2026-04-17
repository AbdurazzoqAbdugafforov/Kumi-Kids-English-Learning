import mongoose, { Document, Model, Schema } from "mongoose";

// ─── Types ─────────────────────────────────────────────────────────────────────
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "student" | "admin";
  plan: "free" | "pro" | "premium";
  learningFocus?:
    | "vocabulary"
    | "reading"
    | "listening"
    | "grammar"
    | "speaking"
    | "none";
  avatar: string;
  coins: number;
  ownedAvatars: string[];
  seasonalClaims: string[];
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: Date | null;
  completed_tests: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ────────────────────────────────────────────────────────────────────
const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false, // never returned in queries by default
    },
    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },
    plan: {
      type: String,
      enum: ["free", "pro", "premium"],
      default: "free",
    },
    learningFocus: {
      type: String,
      enum: [
        "vocabulary",
        "reading",
        "listening",
        "grammar",
        "speaking",
        "none",
      ],
      default: "none",
    },
    avatar: {
      type: String,
      default: "",
    },
    coins: {
      type: Number,
      default: 0,
      min: 0,
    },
    ownedAvatars: {
      type: [String],
      default: ["Penguin"],
    },
    seasonalClaims: {
      type: [String],
      default: [],
    },
    xp: {
      type: Number,
      default: 0,
      min: 0,
    },
    level: {
      type: Number,
      default: 1,
      min: 1,
    },
    streak: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastActiveDate: {
      type: Date,
      default: null,
    },
    completed_tests: [
      {
        type: Schema.Types.ObjectId,
        ref: "Test",
      },
    ],
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        delete ret["password"];
        return ret;
      },
    },
  },
);

// Indexes
UserSchema.index({ xp: -1 }); // for leaderboard (email unique index is auto-created by `unique: true`)

// ─── Model ─────────────────────────────────────────────────────────────────────
const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
