import mongoose, { Document, Model, Schema } from "mongoose";
import { GAME_CATALOG } from "@/lib/game-catalog";

export interface IGameConfigItem {
  id: string;
  enabled: boolean;
  weight: number;
}

export interface IGameConfig extends Document {
  key: "main";
  rotationSize: number;
  items: IGameConfigItem[];
  updatedAt: Date;
  createdAt: Date;
}

const GameConfigItemSchema = new Schema<IGameConfigItem>(
  {
    id: {
      type: String,
      required: true,
      enum: GAME_CATALOG.map((g) => g.id),
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    weight: {
      type: Number,
      default: 1,
      min: 1,
      max: 10,
    },
  },
  { _id: false },
);

const GameConfigSchema = new Schema<IGameConfig>(
  {
    key: {
      type: String,
      enum: ["main"],
      default: "main",
      unique: true,
      index: true,
    },
    rotationSize: {
      type: Number,
      default: 6,
      min: 3,
      max: GAME_CATALOG.length,
    },
    items: {
      type: [GameConfigItemSchema],
      default: () =>
        GAME_CATALOG.map((g) => ({ id: g.id, enabled: true, weight: 1 })),
    },
  },
  { timestamps: true },
);

const GameConfig: Model<IGameConfig> =
  mongoose.models.GameConfig ||
  mongoose.model<IGameConfig>("GameConfig", GameConfigSchema);

export default GameConfig;
