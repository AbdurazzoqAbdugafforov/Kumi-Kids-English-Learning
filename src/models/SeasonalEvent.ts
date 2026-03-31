import mongoose, { Document, Model, Schema } from "mongoose";

export interface ISeasonalEvent extends Document {
  eventId: string;
  title: string;
  mission: string;
  rewardXp: number;
  rewardCoins: number;
  startsAt?: Date;
  endsAt: Date;
  requirements: {
    weeklySessions: number;
    minAverageScore: number;
  };
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SeasonalEventSchema = new Schema<ISeasonalEvent>(
  {
    eventId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    mission: { type: String, required: true },
    rewardXp: { type: Number, required: true, min: 0 },
    rewardCoins: { type: Number, required: true, min: 0 },
    startsAt: { type: Date },
    endsAt: { type: Date, required: true },
    requirements: {
      weeklySessions: { type: Number, required: true, min: 1 },
      minAverageScore: { type: Number, required: true, min: 0, max: 100 },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const SeasonalEvent: Model<ISeasonalEvent> =
  mongoose.models.SeasonalEvent ||
  mongoose.model<ISeasonalEvent>("SeasonalEvent", SeasonalEventSchema);

export default SeasonalEvent;
