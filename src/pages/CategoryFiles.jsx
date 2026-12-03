
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import "./CategoryFiles.css";

const API_URL = "http://https://eduvault-backend-8m0e.onrender.com";

function CategoryFiles() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFiles = useCallback(async () => {
    const token = localStorage.getItem("facultyToken");

    if (!token) {
      alert("Please login as faculty.");
      navigate("/", { replace: true });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/faculty/materials`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401) {
        alert("Your session has expired. Please login again.");
        navigate("/", { replace: true });
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch materials");
      }

      const filteredFiles = data.filter(
        (file) => file.category === category
      );

      setFiles(filteredFiles);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to load materials.");
    } finally {
      setLoading(false);
    }
  }, [category, navigate]);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  const deleteFile = async (id) => {
    if (!window.confirm("Are you sure you want to delete this file?")) {
      return;
    }

    const token = localStorage.getItem("facultyToken");

    try {
      const response = await fetch(`${API_URL}/materials/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401) {
        alert("Your session has expired. Please login again.");
        navigate("/", { replace: true });
        return;
      }

      if (response.ok) {
        alert("File deleted successfully!");

        setFiles((prev) =>
          prev.filter((file) => file.id !== id)
        );
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Delete failed. Please try again.");
    }
  };

  return (
    <div className="category-page">
      <button
        className="back-btn"
        onClick={() => navigate("/materials")}
      >
        ← Back to Materials
      </button>

      <h1 className="category-heading">
        📂 {category}
      </h1>

      <p className="file-count">
        Total Files: {files.length}
      </p>

      {loading ? (
        <div className="no-files">
          <h3>Loading your materials...</h3>
        </div>
      ) : files.length === 0 ? (
        <div className="no-files">
          <h3>No files uploaded yet.</h3>
          <p>Upload your materials from the Materials Dashboard.</p>
        </div>
      ) : (
        <div className="files-container">
          {files.map((file) => (
            <div key={file.id} className="file-card">
              <h3>
                📄 {file.title}

                {Date.now() -
                  new Date(file.timestamp).getTime() <
                  7 * 24 * 60 * 60 * 1000 && (
                  <span className="new-badge">
                    NEW
                  </span>
                )}
              </h3>

              <p>
                <strong>Type:</strong> {file.description}
              </p>

              <p>
                <strong>Uploaded:</strong>{" "}
                {new Date(file.timestamp).toLocaleString("en-IN", {
                  timeZone: "Asia/Kolkata",
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                  hour12: true,
                })}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "10px",
                }}
              >
                <button
                  className="delete-btn"
                  onClick={() => deleteFile(file.id)}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryFiles;
