export const sanitizeUser = (user) => {
  if (!user) {
    return null;
  }

  const {
    password_hash: _passwordHash,
    created_at,
    updated_at,
    full_name,
    company_name,
    company_size,
    ...rest
  } = user;

  return {
    ...rest,
    fullName: full_name,
    companyName: company_name,
    companySize: company_size,
    createdAt: created_at,
    updatedAt: updated_at,
    skills: Array.isArray(rest.skills) ? rest.skills : []
  };
};

export const normalizeJob = (job) => {
  if (!job) {
    return null;
  }

  return {
    ...job,
    companyName: job.company_name,
    employerName: job.employer_name,
    employerCompanyName: job.employer_company_name,
    employerEmail: job.employer_email,
    isFeatured: job.is_featured,
    isRemote: job.is_remote,
    salaryMin: job.salary_min,
    salaryMax: job.salary_max,
    employmentType: job.employment_type,
    experienceLevel: job.experience_level,
    employerId: job.employer_id,
    createdAt: job.created_at,
    updatedAt: job.updated_at,
    applicationCount: Number(job.application_count || 0)
  };
};

export const normalizeApplication = (application) => {
  if (!application) {
    return null;
  }

  return {
    ...application,
    companyName: application.company_name,
    candidateName: application.candidate_name,
    candidateId: application.candidate_id,
    employerId: application.employer_id,
    jobId: application.job_id,
    resumePath: application.resume_path,
    resumeOriginalName: application.resume_original_name,
    createdAt: application.created_at,
    updatedAt: application.updated_at
  };
};
