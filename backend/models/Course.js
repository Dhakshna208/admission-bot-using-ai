import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    duration: { type: String, required: true },
    eligibility: { type: String, required: true },
    fees: { type: Number, required: true, min: 0 },
    seats: { type: Number, required: true, min: 0 },
    description: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
