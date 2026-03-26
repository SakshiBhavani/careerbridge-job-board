import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import useAuth from "../hooks/useAuth";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "candidate",
    companyName: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setSubmitting(true);
      const user = await register(form);
      navigate(user.role === "employer" ? "/dashboard/employer" : "/dashboard/candidate", { replace: true });
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container auth-shell">
        <form className="panel auth-card" onSubmit={handleSubmit}>
          <span className="eyebrow">Join CareerBridge</span>
          <h1>Create a candidate or employer account</h1>
          <p>Role-based dashboards appear automatically after registration.</p>

          {error ? <p className="notice">{error}</p> : null}

          <label>
            Full name
            <input
              value={form.fullName}
              onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
              minLength="8"
            />
          </label>

          <label>
            Role
            <select value={form.role} onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}>
              <option value="candidate">Candidate</option>
              <option value="employer">Employer</option>
            </select>
          </label>

          {form.role === "employer" ? (
            <label>
              Company name
              <input
                value={form.companyName}
                onChange={(event) => setForm((current) => ({ ...current, companyName: event.target.value }))}
                required
              />
            </label>
          ) : null}

          <button type="submit" className="button button-primary" disabled={submitting}>
            {submitting ? "Creating..." : "Create Account"}
          </button>

          <p className="caption">
            Already registered? <Link to="/login">Login here</Link>.
          </p>
        </form>
      </div>
    </section>
  );
};

export default RegisterPage;
