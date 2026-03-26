import express from "express";
import { getCandidateDashboard, getEmployerDashboard } from "../controllers/dashboardController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/candidate", protect, requireRole("candidate"), getCandidateDashboard);
router.get("/employer", protect, requireRole("employer"), getEmployerDashboard);

export default router;
