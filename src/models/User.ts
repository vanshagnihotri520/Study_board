import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Optional for OAuth
  board: { type: String },
  class: { type: String, default: "12" },
  avatar: { type: String },
  streak: { type: Number, default: 0 },
  completedChapters: [{ type: mongoose.Schema.Types.ObjectId, ref: "Chapter" }],
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model("User", UserSchema);
