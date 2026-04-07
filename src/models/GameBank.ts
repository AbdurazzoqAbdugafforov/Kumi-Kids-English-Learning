import mongoose, { Document, Model, Schema } from "mongoose";

export type GameBankId =
  | "word-match"
  | "animal-guess"
  | "missing-word"
  | "category-pick"
  | "count100"
  | "spelling"
  | "flash-sprint"
  | "rhyme-match";

export interface IGameBank extends Document {
  gameId: GameBankId;
  items: unknown[];
  updatedAt: Date;
  createdAt: Date;
}

const GameBankSchema = new Schema<IGameBank>(
  {
    gameId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      enum: [
        "word-match",
        "animal-guess",
        "missing-word",
        "category-pick",
        "count100",
        "spelling",
        "flash-sprint",
        "rhyme-match",
      ],
    },
    items: {
      type: [Schema.Types.Mixed],
      default: [],
    },
  },
  { timestamps: true },
);

const GameBank: Model<IGameBank> =
  mongoose.models.GameBank ||
  mongoose.model<IGameBank>("GameBank", GameBankSchema);

export default GameBank;
