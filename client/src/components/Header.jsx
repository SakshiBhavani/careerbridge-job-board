import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const navClassName = ({ isActive }) => (isActive ? "active" : "");

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="site-header">
      <div className="container header-row">
        <NavLink to="/" className="brand">
          <span className="brand-mark">CB</span>
          <span className="brand-copy">
            CareerBridge
            <small>Find the next right role</small>
          </span>
        </NavLink>

        <nav className="main-nav">
          <NavLink to="/" end className={navClassName}>
            Home
          </NavLink>
          <NavLink to="/jobs" className={navClassName}>
            Jobs
          </NavLink>
          {user?.role === "employer" && (
            <NavLink to="/dashboard/employer" className={navClassName}>
              Employer Dashboard
            </NavLink>
          )}
          {user?.role === "candidate" && (
            <NavLink to="/dashboard/candidate" className={navClassName}>
              Candidate Dashboard
            </NavLink>
          )}
        </nav>

        <div className="header-actions">
          <span className="header-badge">Smarter Hiring</span>
          {user ? (
            <>
              <span className="user-pill">{user.fullName || user.full_name}</span>
              <button type="button" className="button button-ghost" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="button button-ghost">
                Login
              </NavLink>
              <NavLink to="/register" className="button button-primary">
                Join Now
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
