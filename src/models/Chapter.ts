import mongoose from "mongoose";

const ChapterSchema = new mongoose.Schema({
  subjectId: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
  title: { type: String, required: true },
  slug: { type: String, required: true },
  order: { type: Number, required: true },
}, { timestamps: true });

export const Chapter = mongoose.models.Chapter || mongoose.model("Chapter", ChapterSchema);
