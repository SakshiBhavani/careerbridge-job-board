import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getErrorMessage, jobsApi } from "../api/client";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import SectionTitle from "../components/SectionTitle";
import { mockJobs } from "../data/mockJobs";

const HomePage = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState(mockJobs.filter((job) => job.isFeatured));
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFeaturedJobs = async () => {
      try {
        const { jobs: featuredJobs } = await jobsApi.featured();
        setJobs(featuredJobs);
      } catch (fetchError) {
        setError(`${getErrorMessage(fetchError)} Showing available listings instead.`);
      }
    };

    loadFeaturedJobs();
  }, []);

  const handleSearch = ({ search, location }) => {
    const params = new URLSearchParams();

    if (search) {
      params.set("search", search);
    }

    if (location) {
      params.set("location", location);
    }

    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Smarter Hiring</span>
            <h1>Connect serious employers with candidates who are ready to move.</h1>
            <p>
              CareerBridge is designed like a polished hiring bulletin: clear signals, strong search, role-based
              dashboards, resume uploads, and application updates without the clutter that usually makes job
              boards feel disposable.
            </p>
            <div className="hero-proof">
              <span>Clear job search</span>
              <span>Fast applications</span>
              <span>Hiring updates</span>
            </div>
            <SearchBar onSearch={handleSearch} />
            <div className="hero-actions">
              <Link to="/register" className="button button-primary">
                Create an Account
              </Link>
              <Link to="/jobs" className="button button-secondary">
                Explore Open Roles
              </Link>
            </div>
          </div>

          <div className="hero-panel hero-board stack">
            <div className="board-card board-card-primary">
              <div className="board-card-label">Live Hiring Snapshot</div>
              <h3>One place for posting, applying, and following up.</h3>
              <p>
                Employers publish roles fast. Candidates search, apply, and keep track of progress without leaving
                the same product.
              </p>
            </div>
            <div className="metric-strip">
              <div>
                <strong>Fresh roles</strong>
                <span>Find active openings across design, product, and engineering.</span>
              </div>
              <div>
                <strong>Easy apply</strong>
                <span>Send your resume and cover letter from the same workflow.</span>
              </div>
              <div>
                <strong>Clear updates</strong>
                <span>Track progress after you apply and keep every step visible.</span>
              </div>
            </div>
            <div className="board-stack">
              <div className="panel accent-panel">
                <h3>Employer control room</h3>
                <p>Manage company details, publish openings, and move applicants across hiring stages.</p>
              </div>
              <div className="panel accent-panel-secondary">
                <h3>Candidate profile hub</h3>
                <p>Track applications, keep a polished profile, and apply with a resume in a few clicks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section ribbon-section">
        <div className="container ribbon-grid">
          <div className="ribbon-copy">
            <span className="eyebrow">Built For Fast Hiring</span>
            <h2>A complete product story, not just a listings page.</h2>
          </div>
          <div className="ribbon-points">
            <div>
              <strong>Searchable Listings</strong>
              <span>Keyword, location, experience, and remote filters</span>
            </div>
            <div>
              <strong>Application Workflow</strong>
              <span>Resume upload, cover letter, and status updates</span>
            </div>
            <div>
              <strong>Employer + Candidate Dashboards</strong>
              <span>Profile management and role-specific actions</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <SectionTitle
            eyebrow="Featured Roles"
            title="Hand-picked openings for the home page"
            body="These featured roles highlight active hiring opportunities from employers currently hiring."
          />
          {error ? <p className="notice">{error}</p> : null}
          <div className="job-grid">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section soft-section">
        <div className="container stack">
          <SectionTitle
            eyebrow="How It Works"
            title="A clear hiring flow for both sides of the process"
            body="The experience is organized around the key actions employers and candidates need every day."
          />

          <div className="feature-grid">
            <div className="feature-card">
              <span className="feature-step">01</span>
              <h3>Employers publish roles</h3>
              <p>Create job posts, mark featured listings, and manage applicant flow from one dashboard.</p>
            </div>
            <div className="feature-card">
              <span className="feature-step">02</span>
              <h3>Candidates discover and apply</h3>
              <p>Use search and filters, review job detail pages, then submit a resume and cover letter.</p>
            </div>
            <div className="feature-card">
              <span className="feature-step">03</span>
              <h3>Updates stay visible</h3>
              <p>Both sides can track progress through dashboards, with notification hooks for follow-up emails.</p>
            </div>
          </div>

          <div className="demo-panel">
            <div>
              <span className="eyebrow">Why CareerBridge</span>
              <h3>Everything stays connected from search to hiring decisions.</h3>
            </div>
            <div className="demo-credentials">
              <div>
                <strong>For Employers</strong>
                <span>Post roles and manage openings</span>
                <span>Review applicants and update status</span>
              </div>
              <div>
                <strong>For Candidates</strong>
                <span>Search jobs and apply with a resume</span>
                <span>Track applications from the dashboard</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
