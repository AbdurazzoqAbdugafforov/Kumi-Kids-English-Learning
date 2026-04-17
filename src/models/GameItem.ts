import mongoose, { Document, Model, Schema } from "mongoose";

export interface IGameItem extends Document {
  type: "quiz" | "match" | "translate" | "listen";
  question: string;
  options: string[];
  answer: string;
}

const GameItemSchema = new Schema<IGameItem>(
  {
    type: {
      type: String,
      enum: ["quiz", "match", "translate", "listen"],
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    options: {
      type: [String],
      default: [],
    },
    answer: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const GameItem: Model<IGameItem> =
  mongoose.models.GameItem ||
  mongoose.model<IGameItem>("GameItem", GameItemSchema);
