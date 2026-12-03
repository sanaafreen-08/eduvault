
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./StudentNavbar.css";

const API_URL = "http://https://eduvault-backend-8m0e.onrender.com";

function StudentNavbar() {
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "Student";

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Fetch newly uploaded files
  const checkNotifications = async () => {
    try {
      const response = await fetch(`${API_URL}/materials`);

      if (!response.ok) {
        throw new Error("Failed to fetch materials");
      }

      const files = await response.json();

      const oldFiles =
        JSON.parse(localStorage.getItem("seenFiles")) || [];

      const newFiles = files.filter(
        (file) => !oldFiles.includes(file.id)
      );

      setNotifications(newFiles);
    } catch (error) {
      console.log("Notification error:", error);
    }
  };

  useEffect(() => {
    checkNotifications();

    const interval = setInterval(() => {
      checkNotifications();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Open notification dropdown
  const openNotifications = () => {
    const nextState = !showNotifications;

    setShowNotifications(nextState);

    if (nextState) {
      const oldFiles =
        JSON.parse(localStorage.getItem("seenFiles")) || [];

      const currentIds = notifications.map((file) => file.id);

      const updatedSeenFiles = [
        ...new Set([...oldFiles, ...currentIds]),
      ];

      localStorage.setItem(
        "seenFiles",
        JSON.stringify(updatedSeenFiles)
      );
    }
  };

  // Open selected file
  const openNotification = (file) => {
    setShowNotifications(false);

    navigate("/student-files", {
      state: {
        fileId: file.id,
      },
    });
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    localStorage.removeItem("username");

    navigate("/", {
      replace: true,
    });
  };

  // Close mobile menu after navigation
  const closeMobileMenu = () => {
    setShowMobileMenu(false);
    setShowNotifications(false);
  };

  return (
    <nav className="student-navbar">

      {/* BRAND */}
      <div
        className="student-brand"
        onClick={() => navigate("/student-dashboard")}
      >
        <img
          src="/eduvault-logo.png"
          alt="EduVault Logo"
          className="student-brand-logo"
        />

        <div className="student-brand-text">
          <h2>EduVault</h2>
          <span>STUDENT PORTAL</span>
        </div>
      </div>

      {/* WELCOME MESSAGE */}
      <div className="student-welcome">
        <span className="welcome-dot"></span>
        <span>
          Welcome, <strong>{username}</strong>
        </span>
        <span className="welcome-wave">👋</span>
      </div>

      {/* NAVIGATION */}
      <ul className={`student-links ${showMobileMenu ? "mobile-open" : ""}`}>

        <li>
          <NavLink
            to="/student-dashboard"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              isActive ? "student-nav-link active" : "student-nav-link"
            }
          >
            <span className="nav-icon">⌂</span>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/student-files"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              isActive ? "student-nav-link active" : "student-nav-link"
            }
          >
            <span className="nav-icon">▤</span>
            Files
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/student-profile"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              isActive ? "student-nav-link active" : "student-nav-link"
            }
          >
            <span className="nav-icon">◉</span>
            Profile
          </NavLink>
        </li>

        {/* CONTACT */}
        <li>
          <NavLink
            to="/contact"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              isActive ? "student-nav-link active" : "student-nav-link"
            }
          >
            <span className="nav-icon">✉</span>
            Contact
          </NavLink>
        </li>

        <li className="mobile-logout-item">
          <button className="logout-nav-btn" onClick={logout}>
            <span>↪</span> Logout
          </button>
        </li>

      </ul>

      {/* RIGHT ACTIONS */}
      <div className="student-nav-actions">

        {/* NOTIFICATIONS */}
        <div className="notification-box">

          <button
            className={`notification-btn ${
              showNotifications ? "notification-active" : ""
            }`}
            onClick={openNotifications}
            aria-label="Notifications"
          >
            <span className="notification-bell">♧</span>

            {notifications.length > 0 && (
              <span className="notification-count">
                {notifications.length > 99
                  ? "99+"
                  : notifications.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">

              <div className="notification-header">
                <div>
                  <h3>Notifications</h3>
                  <p>Latest study materials</p>
                </div>

                <span className="notification-header-icon">♧</span>
              </div>

              <div className="notification-content">

                {notifications.length === 0 ? (
                  <div className="no-notifications">
                    <div className="empty-notification-icon">✓</div>
                    <strong>You're all caught up!</strong>
                    <p>No new uploads at the moment.</p>
                  </div>
                ) : (
                  notifications.map((file) => (
                    <div
                      className="notification-item"
                      key={file.id}
                      onClick={() => openNotification(file)}
                    >
                      <div className="notification-file-icon">
                        PDF
                      </div>

                      <div className="notification-file-info">
                        <strong>{file.title}</strong>
                        <small>{file.category}</small>
                        <span>Click to view material →</span>
                      </div>

                      <span className="notification-new-dot"></span>
                    </div>
                  ))
                )}

              </div>

              <div className="notification-footer">
                <span>EduVault Updates</span>
                <span>Learn • Share • Achieve</span>
              </div>

            </div>
          )}

        </div>

        {/* DESKTOP LOGOUT */}
        <button className="logout-nav-btn desktop-logout" onClick={logout}>
          <span>↪</span> Logout
        </button>

        {/* MOBILE MENU */}
        <button
          className="mobile-menu-btn"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          aria-label="Toggle navigation menu"
        >
          {showMobileMenu ? "✕" : "☰"}
        </button>

      </div>

    </nav>
  );
}

export default StudentNavbar;
