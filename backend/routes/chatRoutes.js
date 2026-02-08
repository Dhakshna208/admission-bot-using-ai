import express from "express";
import { getChatHistory, sendMessage } from "../controllers/chatController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/history", protect, authorize("student"), getChatHistory);
router.post("/message", protect, authorize("student"), sendMessage);

export default router;
