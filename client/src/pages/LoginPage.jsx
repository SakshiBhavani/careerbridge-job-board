import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import useAuth from "../hooks/useAuth";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setSubmitting(true);
      const user = await login(form);
      navigate(redirectTo || (user.role === "employer" ? "/dashboard/employer" : "/dashboard/candidate"), {
        replace: true
      });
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
          <span className="eyebrow">Welcome Back</span>
          <h1>Sign in to your CareerBridge account</h1>
          <p>Access your account to manage hiring, applications, and profile details.</p>

          {error ? <p className="notice">{error}</p> : null}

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
            />
          </label>

          <button type="submit" className="button button-primary" disabled={submitting}>
            {submitting ? "Signing in..." : "Login"}
          </button>

          <p className="caption">
            Need an account? <Link to="/register">Create one here</Link>.
          </p>
        </form>
      </div>
    </section>
  );
};

export default LoginPage;
