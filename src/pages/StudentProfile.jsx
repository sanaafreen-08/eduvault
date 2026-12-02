
import { useState, useEffect } from "react";
import "./StudentProfile.css";
import studentImg from "../assets/student.jpeg";
import developersLogo from "../assets/developers-logo.jpeg";

function StudentProfile() {
  const studentRollNo =
    localStorage.getItem("studentRollNo") || "student";

  const getSavedProfile = () => {
    try {
      return JSON.parse(
        localStorage.getItem(`profile_${studentRollNo}`)
      );
    } catch {
      return null;
    }
  };

  const [editMode, setEditMode] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("profileTheme");
    return savedTheme === null ? true : savedTheme === "dark";
  });

  const [student, setStudent] = useState(() => {
    const savedProfile = getSavedProfile();

    return {
      name: localStorage.getItem("username") || "Student",
      email: "student@gmail.com",
      rollNo: studentRollNo,
      branch: "Computer Science",
      year: "3rd Year",
      ...savedProfile,
      downloads:
        Number(localStorage.getItem(`downloadCount_${studentRollNo}`)) || 0,
      favourites:
        Number(localStorage.getItem(`favoriteCount_${studentRollNo}`)) || 0,
    };
  });

  // Save theme preference
  useEffect(() => {
    localStorage.setItem(
      "profileTheme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  // Refresh download and favourite counts
  useEffect(() => {
    const updateStats = () => {
      setStudent((previous) => ({
        ...previous,
        downloads:
          Number(
            localStorage.getItem(`downloadCount_${studentRollNo}`)
          ) || 0,
        favourites:
          Number(
            localStorage.getItem(`favoriteCount_${studentRollNo}`)
          ) || 0,
      }));
    };

    updateStats();

    window.addEventListener("focus", updateStats);

    return () => {
      window.removeEventListener("focus", updateStats);
    };
  }, [studentRollNo]);

  // Update student fields
  const handleChange = (field, value) => {
    setStudent((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Save profile
  const saveProfile = () => {
    const updatedStudent = {
      ...student,
      name: student.name.trim(),
      email: student.email.trim(),
    };

    if (!updatedStudent.name || !updatedStudent.email) {
      alert("Please enter your name and email.");
      return;
    }

    localStorage.setItem(
      `profile_${studentRollNo}`,
      JSON.stringify(updatedStudent)
    );

    localStorage.setItem("username", updatedStudent.name);

    setStudent(updatedStudent);
    setEditMode(false);
  };

  // Cancel editing
  const cancelEdit = () => {
    const savedProfile = getSavedProfile();

    if (savedProfile) {
      setStudent((previous) => ({
        ...previous,
        ...savedProfile,
        downloads: previous.downloads,
        favourites: previous.favourites,
      }));
    }

    setEditMode(false);
  };

  return (
    <div
      className={`student-profile-page ${
        darkMode ? "dark" : "light"
      }`}
    >
      {/* PAGE HEADER */}
      <div className="profile-page-header">
        <div>
          <span className="profile-eyebrow">
            YOUR ACCOUNT
          </span>

          <h1>Student Profile</h1>

          <p>
            Manage your personal information and track your learning activity.
          </p>
        </div>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "☾ Dark Mode"}
        </button>
      </div>

      {/* MAIN PROFILE CARD */}
      <div className="profile-card">

        {/* PROFILE LEFT */}
        <div className="profile-left">

          <div className="student-image-wrapper">
            <div className="profile-image-glow"></div>

            <img
              src={studentImg}
              alt="Student profile"
              className="student-profile-image"
            />

            <span className="profile-online-indicator"></span>
          </div>

          <span className="profile-status">
            <span></span>
            Active Student
          </span>

          <h2 className="profile-student-name">
            {student.name}
          </h2>

          <p className="profile-student-branch">
            {student.branch} Student
          </p>

          <div className="profile-left-divider"></div>

          <div className="profile-id">
            <span>STUDENT ID</span>
            <strong>{student.rollNo}</strong>
          </div>

          <div className="profile-left-tagline">
            Learn <span>•</span> Share <span>•</span> Achieve
          </div>

        </div>

        {/* PROFILE RIGHT */}
        <div className="profile-right">

          <div className="profile-details-heading">
            <div>
              <span className="profile-eyebrow">
                PERSONAL INFORMATION
              </span>

              <h2>Profile Details</h2>
            </div>

            {!editMode && (
              <button
                className="edit-profile-btn"
                onClick={() => setEditMode(true)}
              >
                ✎ Edit Profile
              </button>
            )}
          </div>

          <div className="profile-fields">

            <div className="profile-item">
              <label>Full Name</label>

              {editMode ? (
                <input
                  type="text"
                  value={student.name}
                  onChange={(e) =>
                    handleChange("name", e.target.value)
                  }
                  placeholder="Enter your name"
                />
              ) : (
                <div className="profile-value">
                  <span className="field-icon">♙</span>
                  {student.name}
                </div>
              )}
            </div>

            <div className="profile-item">
              <label>Email Address</label>

              {editMode ? (
                <input
                  type="email"
                  value={student.email}
                  onChange={(e) =>
                    handleChange("email", e.target.value)
                  }
                  placeholder="Enter your email"
                />
              ) : (
                <div className="profile-value">
                  <span className="field-icon">✉</span>
                  {student.email}
                </div>
              )}
            </div>

            <div className="profile-item">
              <label>Roll Number</label>

              <div className="profile-value readonly-value">
                <span className="field-icon">▤</span>
                {student.rollNo}
                <span className="readonly-label">FIXED</span>
              </div>
            </div>

            <div className="profile-item">
              <label>Branch</label>

              {editMode ? (
                <input
                  type="text"
                  value={student.branch}
                  onChange={(e) =>
                    handleChange("branch", e.target.value)
                  }
                  placeholder="Enter your branch"
                />
              ) : (
                <div className="profile-value">
                  <span className="field-icon">⌂</span>
                  {student.branch}
                </div>
              )}
            </div>

            <div className="profile-item">
              <label>Academic Year</label>

              {editMode ? (
                <input
                  type="text"
                  value={student.year}
                  onChange={(e) =>
                    handleChange("year", e.target.value)
                  }
                  placeholder="Enter your year"
                />
              ) : (
                <div className="profile-value">
                  <span className="field-icon">▣</span>
                  {student.year}
                </div>
              )}
            </div>

          </div>

          {/* EDIT ACTIONS */}
          {editMode && (
            <div className="profile-edit-actions">
              <button
                className="save-profile-btn"
                onClick={saveProfile}
              >
                ✓ Save Changes
              </button>

              <button
                className="cancel-profile-btn"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            </div>
          )}

          {/* STUDENT ACTIVITY */}
          <div className="profile-activity">

            <div className="activity-heading">
              <div>
                <span className="profile-eyebrow">
                  YOUR ACTIVITY
                </span>
                <h3>Learning Statistics</h3>
              </div>
            </div>

            <div className="stats">

              <div className="stat-card download-stat">
                <div className="stat-icon">↓</div>

                <div>
                  <h2>{student.downloads}</h2>
                  <p>Downloads</p>
                </div>
              </div>

              <div className="stat-card favourite-stat">
                <div className="stat-icon">♥</div>

                <div>
                  <h2>{student.favourites}</h2>
                  <p>Favourite Files</p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* FOOTER */}
      <footer className="profile-footer">
        <img
          src={developersLogo}
          alt="Developers"
          className="profile-developers-logo"
        />

        <p>
          © {new Date().getFullYear()} EduVault. All Rights Reserved.
        </p>

        <span>Learn • Share • Achieve</span>
      </footer>

    </div>
  );
}

export default StudentProfile;
