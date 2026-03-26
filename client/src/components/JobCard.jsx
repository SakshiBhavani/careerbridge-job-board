import { Link } from "react-router-dom";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);

const JobCard = ({ job }) => (
  <article className="job-card">
    <div className="job-card-top">
      <div>
        <span className="eyebrow">{job.companyName || job.company_name}</span>
        <h3>{job.title}</h3>
      </div>
      {job.isFeatured ? <span className="tag tag-featured">Featured</span> : null}
    </div>

    <div className="job-meta">
      <span>{job.location}</span>
      <span>{job.employmentType || job.employment_type}</span>
      <span>{job.experienceLevel || job.experience_level}</span>
    </div>

    <p>{job.description}</p>

    <div className="job-card-bottom">
      <strong>
        {formatCurrency(job.salaryMin || job.salary_min)} - {formatCurrency(job.salaryMax || job.salary_max)}
      </strong>
      <Link to={`/jobs/${job.id}`} className="button button-secondary">
        View Details
      </Link>
    </div>
  </article>
);

export default JobCard;
