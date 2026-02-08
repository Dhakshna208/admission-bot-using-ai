import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    documents: [{ type: String }],
    status: {
      type: String,
      enum: ["applied", "approved", "rejected"],
      default: "applied"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Application", applicationSchema);
