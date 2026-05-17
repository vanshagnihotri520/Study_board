import mongoose from "mongoose";

const MockTestSchema = new mongoose.Schema({
  subjectId: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
  title: { type: String, required: true },
  questions: [{
    questionText: String,
    options: [String],
    correctAnswer: String,
    explanation: String
  }],
  duration: { type: Number, required: true }, // in minutes
  marks: { type: Number, required: true },
}, { timestamps: true });

export const MockTest = mongoose.models.MockTest || mongoose.model("MockTest", MockTestSchema);
