import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: { type: String, enum: ["student", "bot"], required: true },
    text: { type: String, required: true }
  },
  { _id: false }
);

const chatSessionSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    messages: [messageSchema],
    admissionFlow: {
      active: { type: Boolean, default: false },
      step: {
        type: String,
        enum: ["none", "course_selection", "eligibility_check", "document_upload", "submission"],
        default: "none"
      },
      draftCourseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", default: null },
      documents: [{ type: String }]
    }
  },
  { timestamps: true }
);

export default mongoose.model("ChatSession", chatSessionSchema);
