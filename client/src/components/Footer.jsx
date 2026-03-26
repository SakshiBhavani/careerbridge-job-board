import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="site-footer">
    <div className="container stack">
      <div className="footer-banner">
        <div>
          <span className="eyebrow">CareerBridge</span>
          <h3>Find the right role. Hire the right people.</h3>
        </div>
        <Link to="/jobs" className="button button-primary">
          Browse Jobs
        </Link>
      </div>

      <div className="footer-grid">
        <div>
          <h4>Employers</h4>
          <p>Create job openings, manage applicants, and keep your hiring pipeline organized.</p>
        </div>
        <div>
          <h4>Candidates</h4>
          <p>Search opportunities, apply with confidence, and follow every application from your dashboard.</p>
        </div>
        <div>
          <h4>CareerBridge</h4>
          <p>A cleaner hiring experience built around clarity, speed, and better matches.</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
