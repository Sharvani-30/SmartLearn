import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String },   // e.g. "Web Development", "AI"
  rating: { type: Number, default: 0 },
  link: { type: String },
  provider: { type: String },   // e.g. "Coursera"
}, { timestamps: true });

const Course = mongoose.model("Course", courseSchema);
export default Course;
