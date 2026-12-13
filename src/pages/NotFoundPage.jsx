import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="card">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/" className="btn">Back to Home</Link>
    </div>
  );
}

export default NotFoundPage;
