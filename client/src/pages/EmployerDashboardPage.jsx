import { useEffect, useState } from "react";
import { apiAssetBase, applicationsApi, dashboardApi, getErrorMessage, jobsApi } from "../api/client";
import DashboardStat from "../components/DashboardStat";
import useAuth from "../hooks/useAuth";

const emptyJobForm = {
  title: "",
  companyName: "",
  location: "",
  employmentType: "Full-time",
  experienceLevel: "Mid-level",
  salaryMin: "",
  salaryMax: "",
  description: "",
  requirements: "",
  responsibilities: "",
  perks: "",
  isRemote: false,
  isFeatured: false,
  status: "published"
};

const EmployerDashboardPage = () => {
  const { saveProfile, user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || user?.full_name || "",
    companyName: user?.companyName || user?.company_name || "",
    headline: user?.headline || "",
    bio: user?.bio || "",
    location: user?.location || "",
    website: user?.website || "",
    companySize: user?.companySize || user?.company_size || ""
  });
  const [jobForm, setJobForm] = useState(emptyJobForm);
  const [editingJobId, setEditingJobId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingJob, setSavingJob] = useState(false);

  const loadDashboard = async () => {
    try {
      setError("");
      const data = await dashboardApi.employer();
      setDashboard(data);
      setProfileForm({
        fullName: data.profile.fullName || data.profile.full_name || "",
        companyName: data.profile.companyName || data.profile.company_name || "",
        headline: data.profile.headline || "",
        bio: data.profile.bio || "",
        location: data.profile.location || "",
        website: data.profile.website || "",
        companySize: data.profile.companySize || data.profile.company_size || ""
      });
    } catch (fetchError) {
      setError(getErrorMessage(fetchError));
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleProfileSave = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      setSavingProfile(true);
      await saveProfile(profileForm);
      await loadDashboard();
      setSuccess("Employer profile updated.");
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    } finally {
      setSavingProfile(false);
    }
  };

  const handleJobSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      setSavingJob(true);

      if (editingJobId) {
        await jobsApi.update(editingJobId, jobForm);
      } else {
        await jobsApi.create(jobForm);
      }

      await loadDashboard();
      setJobForm(emptyJobForm);
      setEditingJobId(null);
      setSuccess(editingJobId ? "Job updated." : "Job posted successfully.");
    } catch (jobError) {
      setError(getErrorMessage(jobError));
    } finally {
      setSavingJob(false);
    }
  };

  const handleEditJob = (job) => {
    setEditingJobId(job.id);
    setJobForm({
      title: job.title || "",
      companyName: job.companyName || job.company_name || "",
      location: job.location || "",
      employmentType: job.employmentType || job.employment_type || "Full-time",
      experienceLevel: job.experienceLevel || job.experience_level || "Mid-level",
      salaryMin: job.salaryMin || job.salary_min || "",
      salaryMax: job.salaryMax || job.salary_max || "",
      description: job.description || "",
      requirements: job.requirements || "",
      responsibilities: job.responsibilities || "",
      perks: job.perks || "",
      isRemote: Boolean(job.isRemote ?? job.is_remote),
      isFeatured: Boolean(job.isFeatured ?? job.is_featured),
      status: job.status || "published"
    });
  };

  const handleStatusChange = async (applicationId, status) => {
    setError("");
    setSuccess("");

    try {
      await applicationsApi.updateStatus(applicationId, status);
      await loadDashboard();
      setSuccess("Application status updated.");
    } catch (statusError) {
      setError(getErrorMessage(statusError));
    }
  };

  return (
    <section className="page-section">
      <div className="container stack">
        <div className="section-title">
          <span className="eyebrow">Employer Dashboard</span>
          <h1>Publish jobs and manage applicant activity</h1>
          <p>Update company details, post openings, and move candidates through your hiring workflow.</p>
        </div>

        {error ? <p className="notice">{error}</p> : null}
        {success ? <p className="success">{success}</p> : null}

        <div className="dashboard-stats">
          <DashboardStat label="Total Jobs" value={dashboard?.stats.totalJobs || 0} />
          <DashboardStat label="Published Jobs" value={dashboard?.stats.publishedJobs || 0} />
          <DashboardStat label="Applications" value={dashboard?.stats.totalApplications || 0} />
        </div>

        <div className="dashboard-grid">
          <form className="panel stack" onSubmit={handleProfileSave}>
            <h2>Company Profile</h2>

            <label>
              Contact name
              <input
                value={profileForm.fullName}
                onChange={(event) => setProfileForm((current) => ({ ...current, fullName: event.target.value }))}
              />
            </label>

            <label>
              Company name
              <input
                value={profileForm.companyName}
                onChange={(event) => setProfileForm((current) => ({ ...current, companyName: event.target.value }))}
              />
            </label>

            <label>
              Company size
              <input
                value={profileForm.companySize}
                onChange={(event) => setProfileForm((current) => ({ ...current, companySize: event.target.value }))}
              />
            </label>

            <label>
              Headline
              <input
                value={profileForm.headline}
                onChange={(event) => setProfileForm((current) => ({ ...current, headline: event.target.value }))}
              />
            </label>

            <label>
              Location
              <input
                value={profileForm.location}
                onChange={(event) => setProfileForm((current) => ({ ...current, location: event.target.value }))}
              />
            </label>

            <label>
              Website
              <input
                value={profileForm.website}
                onChange={(event) => setProfileForm((current) => ({ ...current, website: event.target.value }))}
              />
            </label>

            <label>
              Bio
              <textarea
                rows="6"
                value={profileForm.bio}
                onChange={(event) => setProfileForm((current) => ({ ...current, bio: event.target.value }))}
              />
            </label>

            <button type="submit" className="button button-primary" disabled={savingProfile}>
              {savingProfile ? "Saving..." : "Save Company Profile"}
            </button>
          </form>

          <form className="panel stack" onSubmit={handleJobSubmit}>
            <h2>{editingJobId ? "Edit Job" : "Post a New Job"}</h2>

            <label>
              Job title
              <input value={jobForm.title} onChange={(event) => setJobForm((current) => ({ ...current, title: event.target.value }))} />
            </label>

            <label>
              Company name
              <input
                value={jobForm.companyName}
                onChange={(event) => setJobForm((current) => ({ ...current, companyName: event.target.value }))}
              />
            </label>

            <label>
              Location
              <input
                value={jobForm.location}
                onChange={(event) => setJobForm((current) => ({ ...current, location: event.target.value }))}
              />
            </label>

            <div className="split-fields">
              <label>
                Job type
                <select
                  value={jobForm.employmentType}
                  onChange={(event) => setJobForm((current) => ({ ...current, employmentType: event.target.value }))}
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </label>

              <label>
                Experience
                <select
                  value={jobForm.experienceLevel}
                  onChange={(event) => setJobForm((current) => ({ ...current, experienceLevel: event.target.value }))}
                >
                  <option value="Entry-level">Entry-level</option>
                  <option value="Mid-level">Mid-level</option>
                  <option value="Senior">Senior</option>
                </select>
              </label>
            </div>

            <div className="split-fields">
              <label>
                Salary min
                <input
                  type="number"
                  value={jobForm.salaryMin}
                  onChange={(event) => setJobForm((current) => ({ ...current, salaryMin: event.target.value }))}
                />
              </label>

              <label>
                Salary max
                <input
                  type="number"
                  value={jobForm.salaryMax}
                  onChange={(event) => setJobForm((current) => ({ ...current, salaryMax: event.target.value }))}
                />
              </label>
            </div>

            <label>
              Description
              <textarea
                rows="4"
                value={jobForm.description}
                onChange={(event) => setJobForm((current) => ({ ...current, description: event.target.value }))}
              />
            </label>

            <label>
              Requirements
              <textarea
                rows="4"
                value={jobForm.requirements}
                onChange={(event) => setJobForm((current) => ({ ...current, requirements: event.target.value }))}
              />
            </label>

            <label>
              Responsibilities
              <textarea
                rows="4"
                value={jobForm.responsibilities}
                onChange={(event) => setJobForm((current) => ({ ...current, responsibilities: event.target.value }))}
              />
            </label>

            <label>
              Perks
              <textarea
                rows="4"
                value={jobForm.perks}
                onChange={(event) => setJobForm((current) => ({ ...current, perks: event.target.value }))}
              />
            </label>

            <div className="split-fields">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={jobForm.isRemote}
                  onChange={(event) => setJobForm((current) => ({ ...current, isRemote: event.target.checked }))}
                />
                Remote-friendly
              </label>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={jobForm.isFeatured}
                  onChange={(event) => setJobForm((current) => ({ ...current, isFeatured: event.target.checked }))}
                />
                Feature on home page
              </label>
            </div>

            <label>
              Status
              <select value={jobForm.status} onChange={(event) => setJobForm((current) => ({ ...current, status: event.target.value }))}>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="closed">Closed</option>
              </select>
            </label>

            <div className="button-row">
              <button type="submit" className="button button-primary" disabled={savingJob}>
                {savingJob ? "Saving..." : editingJobId ? "Update Job" : "Post Job"}
              </button>
              {editingJobId ? (
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => {
                    setEditingJobId(null);
                    setJobForm(emptyJobForm);
                  }}
                >
                  Cancel Edit
                </button>
              ) : null}
            </div>
          </form>
        </div>

        <div className="dashboard-grid">
          <div className="panel stack">
            <h2>My Job Listings</h2>
            {dashboard?.jobs?.length ? (
              dashboard.jobs.map((job) => (
                <article className="job-card compact-job-card" key={job.id}>
                  <div className="job-card-top">
                    <div>
                      <span className="eyebrow">{job.companyName || job.company_name}</span>
                      <h3>{job.title}</h3>
                    </div>
                    <button type="button" className="button button-secondary" onClick={() => handleEditJob(job)}>
                      Edit
                    </button>
                  </div>
                  <div className="job-meta">
                    <span>{job.location}</span>
                    <span>{job.employmentType || job.employment_type}</span>
                    <span>{job.status}</span>
                  </div>
                </article>
              ))
            ) : (
              <p className="caption">No jobs posted yet.</p>
            )}
          </div>

          <div className="panel stack">
            <h2>Recent Applications</h2>
            {dashboard?.applications?.length ? (
              dashboard.applications.map((application) => (
                <article className="application-card" key={application.id}>
                  <div className="application-card-top">
                    <div>
                      <h3>{application.candidateName || application.candidate_name}</h3>
                      <p>
                        Applied for {application.title} at {application.companyName || application.company_name}
                      </p>
                    </div>
                    <select
                      value={application.status}
                      onChange={(event) => handleStatusChange(application.id, event.target.value)}
                    >
                      <option value="applied">Applied</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="rejected">Rejected</option>
                      <option value="hired">Hired</option>
                    </select>
                  </div>
                  <p>{application.cover_letter}</p>
                  <a
                    href={`${apiAssetBase}${application.resumePath}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-link"
                  >
                    Open Resume
                  </a>
                </article>
              ))
            ) : (
              <p className="caption">No applications received yet.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmployerDashboardPage;
