import asyncHandler from "../utils/asyncHandler.js";
import { query } from "../config/db.js";
import { getCandidateApplications, getEmployerApplications } from "../models/applicationModel.js";
import { getJobsByEmployer } from "../models/jobModel.js";
import { findUserById } from "../models/userModel.js";
import { normalizeApplication, normalizeJob, sanitizeUser } from "../utils/serializers.js";

export const getCandidateDashboard = asyncHandler(async (req, res) => {
  const [user, applications, statsResult] = await Promise.all([
    findUserById(req.user.id),
    getCandidateApplications(req.user.id),
    query(
      `SELECT
         COUNT(*) AS total,
         COUNT(*) FILTER (WHERE status = 'reviewing') AS reviewing,
         COUNT(*) FILTER (WHERE status = 'shortlisted') AS shortlisted
       FROM applications
       WHERE candidate_id = $1`,
      [req.user.id]
    )
  ]);

  res.json({
    profile: sanitizeUser(user),
    applications: applications.map(normalizeApplication),
    stats: {
      totalApplications: Number(statsResult.rows[0].total || 0),
      reviewing: Number(statsResult.rows[0].reviewing || 0),
      shortlisted: Number(statsResult.rows[0].shortlisted || 0)
    }
  });
});

export const getEmployerDashboard = asyncHandler(async (req, res) => {
  const [user, jobs, applications, statsResult] = await Promise.all([
    findUserById(req.user.id),
    getJobsByEmployer(req.user.id),
    getEmployerApplications(req.user.id),
    query(
      `SELECT
         COUNT(*) AS total_jobs,
         COUNT(*) FILTER (WHERE status = 'published') AS published_jobs,
         (SELECT COUNT(*)
          FROM applications
          WHERE job_id IN (SELECT id FROM jobs WHERE employer_id = $1)) AS total_applications
       FROM jobs
       WHERE employer_id = $1`,
      [req.user.id]
    )
  ]);

  res.json({
    profile: sanitizeUser(user),
    jobs: jobs.map(normalizeJob),
    applications: applications.slice(0, 8).map(normalizeApplication),
    stats: {
      totalJobs: Number(statsResult.rows[0].total_jobs || 0),
      publishedJobs: Number(statsResult.rows[0].published_jobs || 0),
      totalApplications: Number(statsResult.rows[0].total_applications || 0)
    }
  });
});
