import { useEffect, useState } from "react";
import { apiAssetBase, dashboardApi, getErrorMessage } from "../api/client";
import DashboardStat from "../components/DashboardStat";
import useAuth from "../hooks/useAuth";

const CandidateDashboardPage = () => {
  const { saveProfile, user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [form, setForm] = useState({
    fullName: user?.fullName || user?.full_name || "",
    headline: user?.headline || "",
    bio: user?.bio || "",
    location: user?.location || "",
    website: user?.website || "",
    skills: Array.isArray(user?.skills) ? user.skills.join(", ") : ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const loadDashboard = async () => {
    try {
      setError("");
      const data = await dashboardApi.candidate();
      setDashboard(data);
      setForm({
        fullName: data.profile.fullName || data.profile.full_name || "",
        headline: data.profile.headline || "",
        bio: data.profile.bio || "",
        location: data.profile.location || "",
        website: data.profile.website || "",
        skills: Array.isArray(data.profile.skills) ? data.profile.skills.join(", ") : ""
      });
    } catch (fetchError) {
      setError(getErrorMessage(fetchError));
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleSave = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      setSaving(true);
      await saveProfile(form);
      await loadDashboard();
      setSuccess("Profile updated successfully.");
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container stack">
        <div className="section-title">
          <span className="eyebrow">Candidate Dashboard</span>
          <h1>Manage your profile and track applications</h1>
          <p>Update your public candidate profile and monitor how your applications are progressing.</p>
        </div>

        {error ? <p className="notice">{error}</p> : null}
        {success ? <p className="success">{success}</p> : null}

        <div className="dashboard-stats">
          <DashboardStat label="Total Applications" value={dashboard?.stats.totalApplications || 0} />
          <DashboardStat label="Reviewing" value={dashboard?.stats.reviewing || 0} />
          <DashboardStat label="Shortlisted" value={dashboard?.stats.shortlisted || 0} />
        </div>

        <div className="dashboard-grid">
          <form className="panel stack" onSubmit={handleSave}>
            <h2>Profile</h2>

            <label>
              Full name
              <input
                value={form.fullName}
                onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
              />
            </label>

            <label>
              Headline
              <input
                value={form.headline}
                onChange={(event) => setForm((current) => ({ ...current, headline: event.target.value }))}
              />
            </label>

            <label>
              Location
              <input
                value={form.location}
                onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))}
              />
            </label>

            <label>
              Website
              <input
                value={form.website}
                onChange={(event) => setForm((current) => ({ ...current, website: event.target.value }))}
              />
            </label>

            <label>
              Skills
              <input
                value={form.skills}
                onChange={(event) => setForm((current) => ({ ...current, skills: event.target.value }))}
                placeholder="React, Node.js, PostgreSQL"
              />
            </label>

            <label>
              Bio
              <textarea
                rows="6"
                value={form.bio}
                onChange={(event) => setForm((current) => ({ ...current, bio: event.target.value }))}
              />
            </label>

            <button type="submit" className="button button-primary" disabled={saving}>
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </form>

          <div className="panel stack">
            <h2>My Applications</h2>
            {dashboard?.applications?.length ? (
              <div className="stack">
                {dashboard.applications.map((application) => (
                  <article className="application-card" key={application.id}>
                    <div>
                      <h3>{application.title}</h3>
                      <p>
                        {application.companyName || application.company_name} - {application.location}
                      </p>
                    </div>
                    <span className={`tag status-${application.status}`}>{application.status}</span>
                    <p>{application.cover_letter}</p>
                    <a
                      href={`${apiAssetBase}${application.resumePath}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-link"
                    >
                      View uploaded resume
                    </a>
                  </article>
                ))}
              </div>
            ) : (
              <p className="caption">No applications yet. Start by browsing open jobs.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CandidateDashboardPage;
