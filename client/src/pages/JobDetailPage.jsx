import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { applicationsApi, getErrorMessage, jobsApi } from "../api/client";
import useAuth from "../hooks/useAuth";
import { mockJobs } from "../data/mockJobs";

const splitLines = (value) => (value ? value.split("\n").filter(Boolean) : []);

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);

const JobDetailPage = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({
    coverLetter: "",
    resume: null
  });

  useEffect(() => {
    const loadJob = async () => {
      try {
        const { job: listing } = await jobsApi.getById(jobId);
        setJob(listing);
      } catch (fetchError) {
        const fallback = mockJobs.find((item) => String(item.id) === String(jobId));
        setJob(fallback || null);
        setError(fallback ? `${getErrorMessage(fetchError)} Showing available job details instead.` : getErrorMessage(fetchError));
      }
    };

    loadJob();
  }, [jobId]);

  const sections = useMemo(
    () => ({
      requirements: splitLines(job?.requirements),
      responsibilities: splitLines(job?.responsibilities),
      perks: splitLines(job?.perks)
    }),
    [job]
  );

  const handleApply = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!user) {
      navigate("/login", { state: { from: `/jobs/${jobId}` } });
      return;
    }

    if (user.role !== "candidate") {
      setError("Only candidate accounts can apply for jobs.");
      return;
    }

    if (!form.resume) {
      setError("Please attach your resume before submitting.");
      return;
    }

    try {
      setSubmitting(true);
      await applicationsApi.apply({
        jobId,
        coverLetter: form.coverLetter,
        resume: form.resume
      });
      setSuccess("Application submitted successfully. A confirmation email hook has been triggered.");
      setForm({
        coverLetter: "",
        resume: null
      });
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setSubmitting(false);
    }
  };

  if (!job) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="panel">{error || "Job not found."}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container detail-grid">
        <div className="stack">
          <Link to="/jobs" className="inline-link">
            Back to listings
          </Link>

          <div className="panel detail-header">
            <span className="eyebrow">{job.companyName || job.company_name}</span>
            <h1>{job.title}</h1>
            <div className="job-meta">
              <span>{job.location}</span>
              <span>{job.employmentType || job.employment_type}</span>
              <span>{job.experienceLevel || job.experience_level}</span>
              <span>{Boolean(job.isRemote ?? job.is_remote) ? "Remote-friendly" : "On-site / Hybrid"}</span>
            </div>
            <p>{job.description}</p>
          </div>

          <div className="panel">
            <h2>Responsibilities</h2>
            <ul className="detail-list">
              {sections.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <h2>Requirements</h2>
            <ul className="detail-list">
              {sections.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <h2>Perks</h2>
            <ul className="detail-list">
              {sections.perks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="stack">
          <div className="panel sticky-panel">
            <h3>Role Snapshot</h3>
            <div className="snapshot-row">
              <span>Salary Range</span>
              <strong>
                {formatCurrency(job.salaryMin || job.salary_min)} - {formatCurrency(job.salaryMax || job.salary_max)}
              </strong>
            </div>
            <div className="snapshot-row">
              <span>Status</span>
              <strong>{job.status}</strong>
            </div>
            <div className="snapshot-row">
              <span>Applications</span>
              <strong>{job.applicationCount || job.application_count || 0}</strong>
            </div>
            <div className="snapshot-row">
              <span>Resume Uploads</span>
              <strong>PDF, DOC, DOCX</strong>
            </div>
          </div>

          <form className="panel apply-form" onSubmit={handleApply}>
            <h3>Apply for this role</h3>
            <p>Candidate accounts can submit a cover letter and resume directly from this page.</p>

            {error ? <p className="notice">{error}</p> : null}
            {success ? <p className="success">{success}</p> : null}

            <label>
              Cover letter
              <textarea
                rows="7"
                value={form.coverLetter}
                onChange={(event) => setForm((current) => ({ ...current, coverLetter: event.target.value }))}
                placeholder="Tell the employer why you're a strong fit."
              />
            </label>

            <label>
              Resume
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(event) => setForm((current) => ({ ...current, resume: event.target.files?.[0] || null }))}
              />
            </label>

            <button type="submit" className="button button-primary" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Application"}
            </button>

            <p className="caption">
              Logged in as: {user ? `${user.fullName || user.full_name} (${user.role})` : "Guest"}
            </p>
          </form>
        </aside>
      </div>
    </section>
  );
};

export default JobDetailPage;
