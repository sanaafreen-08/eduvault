
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FacultyLogin.css";

const API_URL = "http://https://eduvault-backend-8m0e.onrender.com";

function FacultyLogin() {
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    facultyId: "",
    email: "",
    department: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const endpoint = isRegister
      ? "/faculty/register"
      : "/faculty/login";

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (isRegister) {
        setMessage("Registration successful! Please login.");

        setFormData({
          fullName: "",
          facultyId: "",
          email: formData.email,
          department: "",
          password: ""
        });

        setIsRegister(false);
      } else {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("role", "faculty");
        localStorage.setItem("facultyToken", data.token);
        localStorage.setItem("facultyName", data.faculty.fullName);
        localStorage.setItem(
          "facultyDetails",
          JSON.stringify(data.faculty)
        );

        navigate("/dashboard");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <button
        className="back-btn"
        onClick={() => navigate("/select-role")}
      >
        ← Back
      </button>

      <form className="login-card" onSubmit={handleSubmit}>
        <h1>{isRegister ? "Faculty Registration" : "Faculty Login"}</h1>

        <p>
          {isRegister
            ? "Create your faculty account"
            : "Login to your EduVault account"}
        </p>

        {isRegister && (
          <>
            <input
              type="text"
              name="fullName"
              placeholder="Enter Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="facultyId"
              placeholder="Enter Faculty ID"
              value={formData.facultyId}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="department"
              placeholder="Enter Department"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </>
        )}

        <input
          type="email"
          name="email"
          placeholder="Enter Official Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          minLength={6}
          required
        />

        {message && (
          <p className="demo-password">{message}</p>
        )}

        <button
          type="submit"
          className="login-btn"
          disabled={loading}
        >
          {loading
            ? "Please wait..."
            : isRegister
            ? "Register"
            : "Login"}
        </button>

        <p className="demo-password">
          {isRegister
            ? "Already have an account?"
            : "New faculty member?"}

          <span
            onClick={() => {
              setIsRegister(!isRegister);
              setMessage("");
            }}
            style={{
              marginLeft: "6px",
              cursor: "pointer",
              textDecoration: "underline",
              fontWeight: "700"
            }}
          >
            {isRegister ? "Login here" : "Register here"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default FacultyLogin;
