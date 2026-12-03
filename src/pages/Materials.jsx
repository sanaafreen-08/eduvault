
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Materials.css";
import developersLogo from "../assets/developers-logo.jpeg";

const API_URL = "http://https://eduvault-backend-8m0e.onrender.com";

const categories = [
  "PowerPoint PPTs",
  "Lecture Notes",
  "Textbook Documents",
  "Lab Manual Materials",
];

const Materials = () => {
  return (
    <div className="materials-page">
      <h1 className="dashboard-title">
        My Materials Dashboard
      </h1>

      <div className="categories">
        {categories.map((category) => (
          <CategoryBox
            key={category}
            category={category}
          />
        ))}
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

const CategoryBox = ({ category }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const navigate = useNavigate();

  // UPLOAD FILE
  const submitFile = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const token = localStorage.getItem("facultyToken");

    if (!token) {
      alert("Your faculty session has expired. Please login again.");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();

      formData.append("file", file);
      formData.append("title", file.name);
      formData.append("category", category);
      formData.append("description", file.type);

      const response = await fetch(`${API_URL}/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      console.log("UPLOAD RESPONSE:", data);

      if (response.ok) {
        alert("File uploaded successfully!");

        setFile(null);

        const fileInput = document.getElementById(category);

        if (fileInput) {
          fileInput.value = "";
        }
      } else {
        alert(data.message || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload failed. Please check your backend connection.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="category-card">
      <h2
        className="category-title"
        onClick={() =>
          navigate(`/materials/${encodeURIComponent(category)}`)
        }
      >
        {category}
      </h2>

      <input
        id={category}
        type="file"
        onChange={(e) => setFile(e.target.files[0] || null)}
      />

      <div className="btn-group">
        <button
          className="upload-btn"
          onClick={() => {
            if (file) {
              alert(`${file.name} selected`);
            } else {
              alert("Please select a file first!");
            }
          }}
        >
          Select File
        </button>

        <button
          className="view-btn"
          onClick={() =>
            navigate(`/materials/${encodeURIComponent(category)}`)
          }
        >
          View Files
        </button>

        <button
          className="submit-card-btn"
          onClick={submitFile}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Submit Upload"}
        </button>
      </div>
    </div>
  );
};

export default Materials;
