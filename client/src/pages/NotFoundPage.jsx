import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <section className="page-section">
    <div className="container">
      <div className="panel auth-card">
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>The page you requested does not exist.</p>
        <Link to="/" className="button button-primary">
          Return Home
        </Link>
      </div>
    </div>
  </section>
);

export default NotFoundPage;
