
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChalkboardTeacher,
  FaUserGraduate,
  FaArrowRight,
  FaBookOpen,
  FaGraduationCap,
  FaCloudUploadAlt,
  FaLaptop
} from "react-icons/fa";

import logo from "../assets/logo.jpeg";
import developersLogo from "../assets/developers-logo.jpeg";
import "./LoginSelection.css";

function LoginSelection() {
  const navigate = useNavigate();

  const handleKeyDown = (event, path) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      navigate(path);
    }
  };

  return (
    <div className="selection-page">

      {/* Background effects */}
      <div className="selection-background">
        <div className="selection-glow selection-glow-one"></div>
        <div className="selection-glow selection-glow-two"></div>
        <div className="selection-glow selection-glow-three"></div>
        <div className="selection-grid"></div>
      </div>

      <div className="selection-container">

        {/* Top brand section */}
        <header className="selection-header">

          <div className="logo-circle">
            <div className="logo-glow"></div>
            <img
              src={logo}
              alt="EduVault Logo"
              className="logo-image"
            />
          </div>

          <h1 className="brand-name">
            Edu<span>Vault</span>
          </h1>

          <p className="tagline">
            LEARN <span>•</span> SHARE <span>•</span> ACHIEVE
          </p>

          <div className="brand-line"></div>

        </header>

        {/* Welcome section */}
        <section className="welcome-section">
          <span className="welcome-label">
            <FaBookOpen /> YOUR LEARNING SPACE
          </span>

          <h2 className="welcome">
            Welcome to <span>EduVault</span>
          </h2>

          <p className="welcome-description">
            Choose how you want to continue your journey.
            Your academic world starts here.
          </p>
        </section>

        {/* Role cards */}
        <section className="cards-container">

          {/* Faculty card */}
          <div
            className="role-card faculty-card"
            role="button"
            tabIndex={0}
            onClick={() => navigate("/faculty-login")}
            onKeyDown={(event) =>
              handleKeyDown(event, "/faculty-login")
            }
          >

            <div className="card-top">
              <span className="role-number">01</span>
              <span className="role-tag">FOR EDUCATORS</span>
            </div>

            <div className="role-icon faculty-icon">
              <FaChalkboardTeacher />
              <div className="icon-orbit"></div>
            </div>

            <h3>Faculty</h3>

            <p className="role-description">
              Empower learning by sharing knowledge and
              managing academic resources with ease.
            </p>

            <div className="role-features">
              <span><FaCloudUploadAlt /> Upload resources</span>
              <span><FaBookOpen /> Manage study materials</span>
            </div>

            <div className="continue-link">
              <span>Continue as Faculty</span>
              <span className="continue-arrow">
                <FaArrowRight />
              </span>
            </div>

            <div className="card-bottom-glow"></div>
          </div>

          {/* Student card */}
          <div
            className="role-card student-card"
            role="button"
            tabIndex={0}
            onClick={() => navigate("/student-login")}
            onKeyDown={(event) =>
              handleKeyDown(event, "/student-login")
            }
          >

            <div className="card-top">
              <span className="role-number">02</span>
              <span className="role-tag">FOR LEARNERS</span>
            </div>

            <div className="role-icon student-icon">
              <FaUserGraduate />
              <div className="icon-orbit"></div>
            </div>

            <h3>Student</h3>

            <p className="role-description">
              Explore learning resources, access notes and
              make your academic journey more productive.
            </p>

            <div className="role-features">
              <span><FaBookOpen /> Access study materials</span>
              <span><FaLaptop /> Learn anytime, anywhere</span>
            </div>

            <div className="continue-link">
              <span>Continue as Student</span>
              <span className="continue-arrow">
                <FaArrowRight />
              </span>
            </div>

            <div className="card-bottom-glow"></div>
          </div>

        </section>

        {/* Bottom information */}
        <div className="selection-note">
          <FaGraduationCap />
          <span>One platform. Endless learning possibilities.</span>
        </div>

        {/* Footer */}
        <footer className="footer">

          <div className="developers-logo-container">
            <img
              src={developersLogo}
              alt="EduVault Developers"
              className="developers-logo"
            />
          </div>

          <p className="footer-text">
            © {new Date().getFullYear()} EduVault.
            All Rights Reserved.
          </p>

          <span className="footer-tagline">
            Built with passion for learning.
          </span>

        </footer>

      </div>
    </div>
  );
}

export default LoginSelection;
