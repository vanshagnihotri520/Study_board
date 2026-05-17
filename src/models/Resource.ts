import mongoose from "mongoose";

const ResourceSchema = new mongoose.Schema({
  chapterId: { type: mongoose.Schema.Types.ObjectId, ref: "Chapter", required: true },
  type: { type: String, enum: ["notes", "pyq", "mock"], required: true },
  title: { type: String, required: true },
  pdfUrl: { type: String, required: true },
}, { timestamps: true });

export const Resource = mongoose.models.Resource || mongoose.model("Resource", ResourceSchema);
