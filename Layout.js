import { Link, useNavigate } from "react-router-dom";
import "./Layout.css";

function Layout({ children }) {
  const navigate = useNavigate();

  return (
    <div className="layout">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Student Finance</h2>

        {/* Logo Image */}
        <img 
          src="/logo.png" 
          alt="Student Finance Logo" 
          className="sidebar-image"
        />

        <nav>
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/transactions" className="nav-link">Transactions</Link>
          <Link to="/savings" className="nav-link">Savings Goals</Link>
          <Link to="/analytics" className="nav-link">Analytics</Link>
          <Link to="/profile" className="nav-link">Profile</Link>
        </nav>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}
        >
          Sign Out
        </button>
      </div>

      {/* Main Content */}
      <div className="main">
        {children}
      </div>
    </div>
  );
}

export default Layout;