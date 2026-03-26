import asyncHandler from "../utils/asyncHandler.js";
import { createJob, findJobById, getFeaturedJobs, getJobs, getJobsByEmployer, updateJob } from "../models/jobModel.js";
import { normalizeJob } from "../utils/serializers.js";

const requiredFields = ["title", "companyName", "location", "employmentType", "experienceLevel", "description"];

const validateJobPayload = (payload) => {
  const missingField = requiredFields.find((field) => !payload[field]);

  if (missingField) {
    const error = new Error(`Field "${missingField}" is required.`);
    error.statusCode = 400;
    throw error;
  }
};

export const listFeaturedJobs = asyncHandler(async (_req, res) => {
  const jobs = await getFeaturedJobs();
  res.json({
    jobs: jobs.map(normalizeJob)
  });
});

export const listJobs = asyncHandler(async (req, res) => {
  const jobs = await getJobs(req.query);
  res.json({
    jobs: jobs.map(normalizeJob)
  });
});

export const getJob = asyncHandler(async (req, res) => {
  const job = await findJobById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job not found.");
  }

  res.json({
    job: normalizeJob(job)
  });
});

export const createJobListing = asyncHandler(async (req, res) => {
  try {
    validateJobPayload(req.body);
  } catch (error) {
    res.status(error.statusCode || 400);
    throw error;
  }

  const created = await createJob(req.user.id, {
    ...req.body,
    salaryMin: Number(req.body.salaryMin || 0),
    salaryMax: Number(req.body.salaryMax || 0),
    isRemote: req.body.isRemote === true || req.body.isRemote === "true",
    isFeatured: req.body.isFeatured === true || req.body.isFeatured === "true",
    status: req.body.status || "published"
  });

  res.status(201).json({
    job: normalizeJob(created)
  });
});

export const updateJobListing = asyncHandler(async (req, res) => {
  try {
    validateJobPayload(req.body);
  } catch (error) {
    res.status(error.statusCode || 400);
    throw error;
  }

  const updated = await updateJob(req.params.id, req.user.id, {
    ...req.body,
    salaryMin: Number(req.body.salaryMin || 0),
    salaryMax: Number(req.body.salaryMax || 0),
    isRemote: req.body.isRemote === true || req.body.isRemote === "true",
    isFeatured: req.body.isFeatured === true || req.body.isFeatured === "true",
    status: req.body.status || "published"
  });

  if (!updated) {
    res.status(404);
    throw new Error("Job not found or access denied.");
  }

  res.json({
    job: normalizeJob(updated)
  });
});

export const listEmployerJobs = asyncHandler(async (req, res) => {
  const jobs = await getJobsByEmployer(req.user.id);
  res.json({
    jobs: jobs.map(normalizeJob)
  });
});
