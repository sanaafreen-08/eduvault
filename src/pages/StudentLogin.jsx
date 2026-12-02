
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentLogin.css";

const StudentLogin = () => {
  const [student, setStudent] = useState({
    rollNo: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!student.rollNo.trim() || !student.password) {
      alert("Please fill all fields");
      return;
    }

    if (student.password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "student");
      localStorage.setItem("studentRollNo", student.rollNo.trim());

      navigate("/student-dashboard", {
        replace: true,
      });
    } else {
      alert("Invalid Roll Number or Password");
    }
  };

  return (
    <div className="student-login-page">

      {/* Background Effects */}
      <div className="login-glow glow-one"></div>
      <div className="login-glow glow-two"></div>
      <div className="login-glow glow-three"></div>

      {/* Back Button */}
      <button
        className="student-back-btn"
        onClick={() => navigate("/")}
      >
        <span>←</span> Back
      </button>

      {/* Login Card */}
      <div className="student-login-card">

        {/* Intro Screen Logo */}
        <div className="student-logo-container">
          <img
            src="/eduvault-logo.png"
            alt="EduVault"
            className="student-login-logo"
          />
        </div>

        <div className="student-login-heading">
          <h1>Welcome Back!</h1>
          <p>Student Login</p>
        </div>

        <div className="student-login-divider"></div>

        <p className="student-login-description">
          Access your learning materials and resources
        </p>

        <form onSubmit={handleSubmit}>

          <div className="student-input-group">
            <label>Roll Number</label>
            <input
              type="text"
              placeholder="Enter your roll number"
              value={student.rollNo}
              onChange={(e) =>
                setStudent({
                  ...student,
                  rollNo: e.target.value,
                })
              }
              required
            />
          </div>

          <div className="student-input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={student.password}
              onChange={(e) =>
                setStudent({
                  ...student,
                  password: e.target.value,
                })
              }
              required
            />
          </div>

          <button
            type="submit"
            className="student-login-submit"
          >
            Login to EduVault
            <span> →</span>
          </button>

        </form>

        <p className="student-demo-password">
          Demo Password: <span>1234</span>
        </p>

        <div className="student-login-footer">
          <span>LEARN</span>
          <span className="footer-dot">•</span>
          <span>SHARE</span>
          <span className="footer-dot">•</span>
          <span>ACHIEVE</span>
        </div>

      </div>

    </div>
  );
};

export default StudentLogin;
