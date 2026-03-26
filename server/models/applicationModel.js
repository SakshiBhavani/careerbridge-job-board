import { query } from "../config/db.js";

export const hasAppliedToJob = async (jobId, candidateId) => {
  const result = await query("SELECT id FROM applications WHERE job_id = $1 AND candidate_id = $2", [jobId, candidateId]);
  return Boolean(result.rows[0]);
};

export const createApplication = async ({
  jobId,
  candidateId,
  coverLetter,
  resumePath,
  resumeOriginalName
}) => {
  const result = await query(
    `INSERT INTO applications (job_id, candidate_id, cover_letter, resume_path, resume_original_name)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [jobId, candidateId, coverLetter, resumePath, resumeOriginalName]
  );

  return result.rows[0];
};

export const getCandidateApplications = async (candidateId) => {
  const result = await query(
    `SELECT
        applications.*,
        jobs.title,
        jobs.company_name,
        jobs.location,
        jobs.status AS job_status
     FROM applications
     JOIN jobs ON jobs.id = applications.job_id
     WHERE applications.candidate_id = $1
     ORDER BY applications.created_at DESC`,
    [candidateId]
  );

  return result.rows;
};

export const getEmployerApplications = async (employerId) => {
  const result = await query(
    `SELECT
        applications.*,
        jobs.title,
        jobs.company_name,
        jobs.employer_id,
        users.full_name AS candidate_name,
        users.email AS candidate_email
     FROM applications
     JOIN jobs ON jobs.id = applications.job_id
     JOIN users ON users.id = applications.candidate_id
     WHERE jobs.employer_id = $1
     ORDER BY applications.created_at DESC`,
    [employerId]
  );

  return result.rows;
};

export const updateApplicationStatus = async ({ applicationId, employerId, status }) => {
  const result = await query(
    `UPDATE applications
     SET status = $3, updated_at = NOW()
     WHERE id = $1
       AND job_id IN (SELECT id FROM jobs WHERE employer_id = $2)
     RETURNING *`,
    [applicationId, employerId, status]
  );

  return result.rows[0] || null;
};

export const findApplicationById = async (applicationId) => {
  const result = await query(
    `SELECT
        applications.*,
        jobs.title,
        jobs.company_name,
        jobs.employer_id,
        candidate.full_name AS candidate_name,
        candidate.email AS candidate_email,
        employer.email AS employer_email
     FROM applications
     JOIN jobs ON jobs.id = applications.job_id
     JOIN users AS candidate ON candidate.id = applications.candidate_id
     JOIN users AS employer ON employer.id = jobs.employer_id
     WHERE applications.id = $1`,
    [applicationId]
  );

  return result.rows[0] || null;
};
