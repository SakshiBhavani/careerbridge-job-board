import asyncHandler from "../utils/asyncHandler.js";
import {
  createApplication,
  findApplicationById,
  getCandidateApplications,
  hasAppliedToJob,
  updateApplicationStatus
} from "../models/applicationModel.js";
import { findJobById } from "../models/jobModel.js";
import { normalizeApplication } from "../utils/serializers.js";
import { sendApplicationStatusEmail, sendApplicationSubmittedEmail } from "../services/emailService.js";

export const applyForJob = asyncHandler(async (req, res) => {
  const { jobId, coverLetter } = req.body;

  if (!jobId || !coverLetter) {
    res.status(400);
    throw new Error("Job and cover letter are required.");
  }

  if (!req.file) {
    res.status(400);
    throw new Error("A resume file is required.");
  }

  const job = await findJobById(jobId);

  if (!job || job.status !== "published") {
    res.status(404);
    throw new Error("Job not found.");
  }

  const alreadyApplied = await hasAppliedToJob(jobId, req.user.id);

  if (alreadyApplied) {
    res.status(409);
    throw new Error("You have already applied for this job.");
  }

  const application = await createApplication({
    jobId,
    candidateId: req.user.id,
    coverLetter,
    resumePath: `/uploads/${req.file.filename}`,
    resumeOriginalName: req.file.originalname
  });

  await sendApplicationSubmittedEmail({
    candidateEmail: req.user.email,
    candidateName: req.user.fullName,
    employerEmail: job.employer_email,
    companyName: job.company_name,
    jobTitle: job.title
  });

  res.status(201).json({
    application: normalizeApplication(application)
  });
});

export const listMyApplications = asyncHandler(async (req, res) => {
  const applications = await getCandidateApplications(req.user.id);
  res.json({
    applications: applications.map(normalizeApplication)
  });
});

export const changeApplicationStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!["applied", "reviewing", "shortlisted", "rejected", "hired"].includes(status)) {
    res.status(400);
    throw new Error("Invalid application status.");
  }

  const updated = await updateApplicationStatus({
    applicationId: req.params.id,
    employerId: req.user.id,
    status
  });

  if (!updated) {
    res.status(404);
    throw new Error("Application not found or access denied.");
  }

  const application = await findApplicationById(updated.id);

  await sendApplicationStatusEmail({
    candidateEmail: application.candidate_email,
    candidateName: application.candidate_name,
    jobTitle: application.title,
    status
  });

  res.json({
    application: normalizeApplication(updated)
  });
});
