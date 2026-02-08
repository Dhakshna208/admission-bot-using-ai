import express from "express";
import {
  createApplication,
  getAllApplications,
  getMyApplications,
  updateApplicationStatus
} from "../controllers/admissionController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", protect, authorize("student"), upload.array("documents", 5), createApplication);
router.get("/my", protect, authorize("student"), getMyApplications);
router.get("/", protect, authorize("admin"), getAllApplications);
router.patch("/:id/status", protect, authorize("admin"), updateApplicationStatus);

export default router;
