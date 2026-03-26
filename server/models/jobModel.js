import { query } from "../config/db.js";

const selectBase = `
  SELECT
    jobs.*,
    users.full_name AS employer_name,
    users.company_name AS employer_company_name,
    users.email AS employer_email,
    COUNT(applications.id) AS application_count
  FROM jobs
  JOIN users ON users.id = jobs.employer_id
  LEFT JOIN applications ON applications.job_id = jobs.id
`;

export const getFeaturedJobs = async (limit = 6) => {
  const result = await query(
    `${selectBase}
     WHERE jobs.status = 'published' AND jobs.is_featured = true
     GROUP BY jobs.id, users.id
     ORDER BY jobs.created_at DESC
     LIMIT $1`,
    [limit]
  );

  return result.rows;
};

export const getJobs = async (filters = {}) => {
  const conditions = ["jobs.status = 'published'"];
  const values = [];

  if (filters.search) {
    values.push(`%${filters.search}%`);
    conditions.push(`(
      jobs.title ILIKE $${values.length}
      OR jobs.company_name ILIKE $${values.length}
      OR jobs.location ILIKE $${values.length}
      OR jobs.description ILIKE $${values.length}
    )`);
  }

  if (filters.type) {
    values.push(filters.type);
    conditions.push(`jobs.employment_type = $${values.length}`);
  }

  if (filters.experience) {
    values.push(filters.experience);
    conditions.push(`jobs.experience_level = $${values.length}`);
  }

  if (filters.location) {
    values.push(`%${filters.location}%`);
    conditions.push(`jobs.location ILIKE $${values.length}`);
  }

  if (filters.remote === "true") {
    conditions.push("jobs.is_remote = true");
  }

  const result = await query(
    `${selectBase}
     WHERE ${conditions.join(" AND ")}
     GROUP BY jobs.id, users.id
     ORDER BY jobs.is_featured DESC, jobs.created_at DESC`,
    values
  );

  return result.rows;
};

export const findJobById = async (jobId) => {
  const result = await query(
    `${selectBase}
     WHERE jobs.id = $1
     GROUP BY jobs.id, users.id`,
    [jobId]
  );

  return result.rows[0] || null;
};

export const getJobsByEmployer = async (employerId) => {
  const result = await query(
    `${selectBase}
     WHERE jobs.employer_id = $1
     GROUP BY jobs.id, users.id
     ORDER BY jobs.created_at DESC`,
    [employerId]
  );

  return result.rows;
};

export const createJob = async (employerId, job) => {
  const {
    title,
    companyName,
    location,
    employmentType,
    experienceLevel,
    salaryMin,
    salaryMax,
    description,
    requirements,
    responsibilities,
    perks,
    isRemote,
    isFeatured,
    status
  } = job;

  const result = await query(
    `INSERT INTO jobs (
      employer_id, title, company_name, location, employment_type, experience_level,
      salary_min, salary_max, description, requirements, responsibilities, perks,
      is_remote, is_featured, status
    )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
     RETURNING *`,
    [
      employerId,
      title,
      companyName,
      location,
      employmentType,
      experienceLevel,
      salaryMin,
      salaryMax,
      description,
      requirements,
      responsibilities,
      perks,
      isRemote,
      isFeatured,
      status
    ]
  );

  return result.rows[0];
};

export const updateJob = async (jobId, employerId, job) => {
  const {
    title,
    companyName,
    location,
    employmentType,
    experienceLevel,
    salaryMin,
    salaryMax,
    description,
    requirements,
    responsibilities,
    perks,
    isRemote,
    isFeatured,
    status
  } = job;

  const result = await query(
    `UPDATE jobs
     SET title = $3,
         company_name = $4,
         location = $5,
         employment_type = $6,
         experience_level = $7,
         salary_min = $8,
         salary_max = $9,
         description = $10,
         requirements = $11,
         responsibilities = $12,
         perks = $13,
         is_remote = $14,
         is_featured = $15,
         status = $16,
         updated_at = NOW()
     WHERE id = $1 AND employer_id = $2
     RETURNING *`,
    [
      jobId,
      employerId,
      title,
      companyName,
      location,
      employmentType,
      experienceLevel,
      salaryMin,
      salaryMax,
      description,
      requirements,
      responsibilities,
      perks,
      isRemote,
      isFeatured,
      status
    ]
  );

  return result.rows[0] || null;
};
