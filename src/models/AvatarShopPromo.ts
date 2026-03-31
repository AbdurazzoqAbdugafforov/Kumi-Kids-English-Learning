import mongoose, { Document, Model, Schema } from "mongoose";

export interface IAvatarShopPromo extends Document {
  key: string;
  featuredId: string;
  discountPercent: number;
  endsAt: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AvatarShopPromoSchema = new Schema<IAvatarShopPromo>(
  {
    key: { type: String, required: true, unique: true },
    featuredId: { type: String, required: true },
    discountPercent: { type: Number, required: true, min: 0, max: 95 },
    endsAt: { type: Date, required: true },
    isActive: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const AvatarShopPromo: Model<IAvatarShopPromo> =
  mongoose.models.AvatarShopPromo ||
  mongoose.model<IAvatarShopPromo>("AvatarShopPromo", AvatarShopPromoSchema);

export default AvatarShopPromo;
