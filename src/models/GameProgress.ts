import mongoose, { Document, Model, Schema } from "mongoose";

export interface IGameProgress extends Document {
  userId: mongoose.Types.ObjectId;
  answeredIds: mongoose.Types.ObjectId[];
}

const GameProgressSchema = new Schema<IGameProgress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    answeredIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "GameItem",
      },
    ],
  },
  { timestamps: true },
);

export const GameProgress: Model<IGameProgress> =
  mongoose.models.GameProgress ||
  mongoose.model<IGameProgress>("GameProgress", GameProgressSchema);
