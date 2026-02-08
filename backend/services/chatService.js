import Application from "../models/Application.js";
import ChatSession from "../models/ChatSession.js";
import Course from "../models/Course.js";
import { askGroq } from "./groqService.js";

const hasKeywords = (text, words) => words.some((word) => text.includes(word));

const getOrCreateSession = async (studentId) => {
  const existing = await ChatSession.findOne({ studentId });
  if (existing) return existing;
  return ChatSession.create({ studentId, messages: [] });
};

export const processStudentMessage = async ({ studentId, text }) => {
  const input = text.toLowerCase();
  const session = await getOrCreateSession(studentId);
  session.messages.push({ sender: "student", text });

  let botReply = "";

  if (session.admissionFlow.active) {
    botReply = await continueAdmissionFlow({ session, input, rawText: text, studentId });
  } else if (hasKeywords(input, ["apply", "admission", "enroll"])) {
    session.admissionFlow = {
      active: true,
      step: "course_selection",
      draftCourseId: null,
      documents: []
    };
    const courses = await Course.find().select("name");
    const names = courses.map((c) => `- ${c.name}`).join("\n") || "No courses available right now.";
    botReply = `Great! Let's start your admission process. Please choose one course:\n${names}`;
  } else if (hasKeywords(input, ["course", "fees", "eligibility", "seat", "duration"])) {
    const courses = await Course.find();
    if (!courses.length) {
      botReply = "No courses are added yet. Please check back later.";
    } else {
      botReply = courses
        .map(
          (c) =>
            `${c.name}: Duration ${c.duration}, Eligibility ${c.eligibility}, Fees ₹${c.fees}, Seats ${c.seats}`
        )
        .join("\n");
    }
  } else {
    botReply = await askGroq(text);
  }

  session.messages.push({ sender: "bot", text: botReply });
  await session.save();

  return { reply: botReply, session };
};

const continueAdmissionFlow = async ({ session, input, rawText, studentId }) => {
  if (session.admissionFlow.step === "course_selection") {
    const courses = await Course.find();
    const selected = courses.find((course) => input.includes(course.name.toLowerCase()));

    if (!selected) {
      return "Please type a valid course name from the list so I can continue.";
    }

    session.admissionFlow.step = "eligibility_check";
    session.admissionFlow.draftCourseId = selected._id;
    return `You selected ${selected.name}. Eligibility requirement: ${selected.eligibility}. Type 'yes' if you are eligible.`;
  }

  if (session.admissionFlow.step === "eligibility_check") {
    if (!["yes", "y", "i am eligible"].some((ok) => input.includes(ok))) {
      session.admissionFlow.active = false;
      session.admissionFlow.step = "none";
      return "No problem. You can apply again later once you meet eligibility.";
    }

    session.admissionFlow.step = "document_upload";
    return "Please upload required documents from the admission form, then type 'uploaded'.";
  }

  if (session.admissionFlow.step === "document_upload") {
    if (!input.includes("uploaded")) {
      return "Type 'uploaded' after uploading your documents on the form.";
    }

    session.admissionFlow.step = "submission";
    return "All steps completed. Type 'submit' to finalize your application.";
  }

  if (session.admissionFlow.step === "submission") {
    if (!input.includes("submit")) {
      return "Type 'submit' to create your application.";
    }

    await Application.create({
      studentId,
      courseId: session.admissionFlow.draftCourseId,
      documents: session.admissionFlow.documents,
      status: "applied"
    });

    session.admissionFlow.active = false;
    session.admissionFlow.step = "none";
    return "Application submitted successfully! You can track your status on the Admission Status page.";
  }

  return "Let's continue your admission process.";
};
