import { Link } from "react-router-dom";

export default function Navbar({ onLogout }) {
  const handleLogout = () => {
    if (onLogout) onLogout(); // App will clear token and redirect
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-title">Attendance Dashboard</h2>
      <div className="navbar-links">
        <Link to="/students" className="nav-link">
          Students Attendance
        </Link>
        <Link to="/summary" className="nav-link">
          Summary
        </Link>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}
