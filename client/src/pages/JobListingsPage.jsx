import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getErrorMessage, jobsApi } from "../api/client";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import SectionTitle from "../components/SectionTitle";
import { mockJobs } from "../data/mockJobs";

const JobListingsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState(mockJobs);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const searchKey = searchParams.toString();

  const filters = {
    search: searchParams.get("search") || "",
    location: searchParams.get("location") || "",
    type: searchParams.get("type") || "",
    experience: searchParams.get("experience") || "",
    remote: searchParams.get("remote") || ""
  };

  useEffect(() => {
    const loadJobs = async () => {
      setLoading(true);
      setError("");

      try {
        const { jobs: listings } = await jobsApi.list(filters);
        setJobs(listings);
      } catch (fetchError) {
        const fallbackJobs = mockJobs.filter((job) => {
          const matchesSearch = filters.search
            ? `${job.title} ${job.companyName} ${job.description}`.toLowerCase().includes(filters.search.toLowerCase())
            : true;
          const matchesLocation = filters.location
            ? job.location.toLowerCase().includes(filters.location.toLowerCase())
            : true;
          const matchesType = filters.type ? job.employmentType === filters.type : true;
          const matchesExperience = filters.experience ? job.experienceLevel === filters.experience : true;
          const matchesRemote = filters.remote === "true" ? job.isRemote : true;

          return matchesSearch && matchesLocation && matchesType && matchesExperience && matchesRemote;
        });

        setJobs(fallbackJobs);
        setError(`${getErrorMessage(fetchError)} Showing available listings instead.`);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, [searchKey]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);

    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    setSearchParams(next);
  };

  const handleSearch = ({ search, location }) => {
    const next = new URLSearchParams(searchParams);

    if (search) {
      next.set("search", search);
    } else {
      next.delete("search");
    }

    if (location) {
      next.set("location", location);
    } else {
      next.delete("location");
    }

    setSearchParams(next);
  };

  return (
    <section className="page-section">
      <div className="container stack">
        <SectionTitle
          eyebrow="Job Listings"
          title="Search open roles by keyword, location, format, and experience"
          body="Browse opportunities with filters for role, location, remote work, and experience."
        />

        <SearchBar
          compact
          initialSearch={filters.search}
          initialLocation={filters.location}
          onSearch={handleSearch}
        />

        <div className="filters-card">
          <label>
            Job type
            <select value={filters.type} onChange={(event) => updateParam("type", event.target.value)}>
              <option value="">All</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </label>

          <label>
            Experience
            <select value={filters.experience} onChange={(event) => updateParam("experience", event.target.value)}>
              <option value="">All</option>
              <option value="Entry-level">Entry-level</option>
              <option value="Mid-level">Mid-level</option>
              <option value="Senior">Senior</option>
            </select>
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={filters.remote === "true"}
              onChange={(event) => updateParam("remote", event.target.checked ? "true" : "")}
            />
            Remote only
          </label>
        </div>

        {error ? <p className="notice">{error}</p> : null}
        <p className="results-copy">{loading ? "Loading jobs..." : `${jobs.length} roles found`}</p>

        <div className="job-grid">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobListingsPage;
