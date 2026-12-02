
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import developersLogo from "../assets/developers-logo.jpeg";

const Dashboard = () => {
  const navigate = useNavigate();

  const facultyName =
    localStorage.getItem("facultyName") || "Faculty";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    localStorage.removeItem("facultyName");
    localStorage.removeItem("facultyToken");
    localStorage.removeItem("facultyDetails");

    navigate("/", { replace: true });
  };

  return (
    <div className="dashboard-container">

      <h1>Welcome, {facultyName}!</h1>

      <p className="dashboard-subtitle">
        Welcome to your EduVault Faculty Dashboard
      </p>

      <div className="dashboard-menu">

        <button
          onClick={() => navigate("/home")}
          className="menu-btn"
        >
          🏠 Home
        </button>

        <button
          onClick={() => navigate("/materials")}
          className="menu-btn"
        >
          📚 My Materials
        </button>

        <button
          onClick={() => navigate("/about")}
          className="menu-btn"
        >
          ℹ️ About
        </button>

        

        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          🚪 Logout
        </button>

      </div>

      <footer className="footer">

        <div className="developers-logo-container">
          <img
            src={developersLogo}
            alt="Developers Logo"
            className="developers-logo"
          />
        </div>

        <p className="footer-text">
          © {new Date().getFullYear()} EduVault. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
};

export default Dashboard;
