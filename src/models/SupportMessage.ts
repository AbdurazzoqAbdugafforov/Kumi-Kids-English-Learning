import mongoose, { Document, Model, Schema } from "mongoose";

export interface ISupportMessage extends Document {
  userId: mongoose.Types.ObjectId;
  userName: string;
  userEmail: string;
  category: "problem" | "news" | "info";
  subject: string;
  message: string;
  reply?: string;
  repliedAt?: Date;
  replyReadAt?: Date;
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const SupportMessageSchema = new Schema<ISupportMessage>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    userName: {
      type: String,
      required: true,
      trim: true,
    },
    userEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    category: {
      type: String,
      enum: ["problem", "news", "info"],
      default: "problem",
      required: true,
      index: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 120,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 3000,
    },
    reply: {
      type: String,
      trim: true,
      maxlength: 3000,
    },
    repliedAt: {
      type: Date,
    },
    replyReadAt: {
      type: Date,
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    readAt: {
      type: Date,
    },
  },
  { timestamps: true },
);

SupportMessageSchema.index({ createdAt: -1 });

const SupportMessage: Model<ISupportMessage> =
  mongoose.models.SupportMessage ||
  mongoose.model<ISupportMessage>("SupportMessage", SupportMessageSchema);

export default SupportMessage;
