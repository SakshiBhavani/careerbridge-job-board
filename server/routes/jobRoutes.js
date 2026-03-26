import express from "express";
import {
  createJobListing,
  getJob,
  listEmployerJobs,
  listFeaturedJobs,
  listJobs,
  updateJobListing
} from "../controllers/jobController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", listJobs);
router.get("/featured", listFeaturedJobs);
router.get("/mine", protect, requireRole("employer"), listEmployerJobs);
router.get("/:id", getJob);
router.post("/", protect, requireRole("employer"), createJobListing);
router.put("/:id", protect, requireRole("employer"), updateJobListing);

export default router;
