import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Mini-Twitter</Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="navbar-link">
          Feed
        </Link>
      </div>
    </nav>
  );
}
