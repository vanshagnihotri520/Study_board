import mongoose from "mongoose";

const SubjectSchema = new mongoose.Schema({
  board: { type: String, required: true },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  icon: { type: String },
}, { timestamps: true });

export const Subject = mongoose.models.Subject || mongoose.model("Subject", SubjectSchema);
