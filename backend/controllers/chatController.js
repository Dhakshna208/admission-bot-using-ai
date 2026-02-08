import ChatSession from "../models/ChatSession.js";
import { processStudentMessage } from "../services/chatService.js";

export const sendMessage = async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ message: "message is required" });

  const result = await processStudentMessage({ studentId: req.user._id, text: message });
  res.json({ reply: result.reply });
};

export const getChatHistory = async (req, res) => {
  const session = await ChatSession.findOne({ studentId: req.user._id });
  res.json(session?.messages || []);
};
