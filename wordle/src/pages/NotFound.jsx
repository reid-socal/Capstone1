import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page">
      <h2>Page not found</h2>
      <p>That page doesn't exist.</p>
      <Link to="/" className="btn-link">Go Home</Link>
    </div>
  );
}
