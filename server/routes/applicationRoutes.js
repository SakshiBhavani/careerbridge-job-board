import express from "express";
import {
  applyForJob,
  changeApplicationStatus,
  listMyApplications
} from "../controllers/applicationController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";
import { uploadResume } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/my", protect, requireRole("candidate"), listMyApplications);
router.post("/", protect, requireRole("candidate"), uploadResume.single("resume"), applyForJob);
router.patch("/:id/status", protect, requireRole("employer"), changeApplicationStatus);

export default router;
