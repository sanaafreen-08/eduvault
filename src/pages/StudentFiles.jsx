
import React, { useEffect, useState } from "react";
import "./StudentFiles.css";
import developersLogo from "../assets/developers-logo.jpeg";

const API_URL = "http://https://eduvault-backend-8m0e.onrender.com";

const StudentFiles = () => {
  const studentRollNo =
    localStorage.getItem("studentRollNo") || "student";

  const [files, setFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Materials");
  const [showFavorites, setShowFavorites] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(`favorites_${studentRollNo}`)
      ) || [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH MATERIALS
  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        setLoading(true);

        const response = await fetch(`${API_URL}/materials`);

        if (!response.ok) {
          throw new Error("Unable to fetch materials");
        }

        const data = await response.json();

        setFiles(Array.isArray(data) ? data : []);

        const favs = JSON.parse(
          localStorage.getItem(`favorites_${studentRollNo}`)
        ) || [];

        setFavorites(favs);

        localStorage.setItem(
          `favoriteCount_${studentRollNo}`,
          favs.length
        );

      } catch (err) {
        console.error(err);
        setError("Unable to load materials. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMaterials();
  }, [studentRollNo]);

  // CATEGORIES
  const categories = [
    "All Materials",
    ...new Set(files.map(file => file.category).filter(Boolean))
  ];

  // FAVORITES
  const toggleFavorite = (file) => {
    const alreadyFavorite = favorites.some(
      item => item.id === file.id
    );

    const updatedFavorites = alreadyFavorite
      ? favorites.filter(item => item.id !== file.id)
      : [...favorites, file];

    setFavorites(updatedFavorites);

    localStorage.setItem(
      `favorites_${studentRollNo}`,
      JSON.stringify(updatedFavorites)
    );

    localStorage.setItem(
      `favoriteCount_${studentRollNo}`,
      updatedFavorites.length
    );
  };

  // FILTER MATERIALS
  const filteredFiles = files.filter(file => {
    const matchesSearch =
      file.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.category?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All Materials" ||
      file.category === selectedCategory;

    const matchesFavorites =
      !showFavorites ||
      favorites.some(item => item.id === file.id);

    return matchesSearch && matchesCategory && matchesFavorites;
  });

  // PREVIEW
  const handlePreview = (file) => {
    if (!file.file_url) {
      alert("File not found");
      return;
    }

    window.open(file.file_url, "_blank", "noopener,noreferrer");
  };

  // DOWNLOAD
  const handleDownload = (file) => {
    if (!file.file_url) {
      alert("File not found");
      return;
    }

    const count =
      Number(
        localStorage.getItem(`downloadCount_${studentRollNo}`)
      ) || 0;

    localStorage.setItem(
      `downloadCount_${studentRollNo}`,
      count + 1
    );

    const downloadUrl = file.file_url.replace(
      "/upload/",
      "/upload/fl_attachment/"
    );

    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = file.title || "EduVault-Material";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // DATE FORMAT
  const formatDate = (timestamp) => {
    if (!timestamp) return "Recently uploaded";

    const date = new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
      return "Recently uploaded";
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // NEW MATERIAL CHECK
  const isNewMaterial = (timestamp) => {
    if (!timestamp) return false;

    const date = new Date(timestamp).getTime();

    if (Number.isNaN(date)) return false;

    return Date.now() - date < 7 * 24 * 60 * 60 * 1000;
  };

  // FILE TYPE
  const getFileType = (title = "") => {
    const extension = title.split(".").pop()?.toUpperCase();

    return extension || "FILE";
  };

  return (
    <div className="student-files-page">

      {/* BACKGROUND EFFECTS */}
      <div className="files-glow files-glow-one"></div>
      <div className="files-glow files-glow-two"></div>
      <div className="files-glow files-glow-three"></div>

      {/* NAVBAR */}
      

      {/* MAIN CONTENT */}
      <main className="files-main">

        {/* WELCOME SECTION */}
        <section className="files-welcome">

          <div>
            <span className="files-eyebrow">
              YOUR LEARNING SPACE
            </span>

            <h1>
              Explore Your <span>Materials.</span>
            </h1>

            <p>
              Everything you need to learn, practice and achieve.
              Your academic resources, all in one place.
            </p>
          </div>

          <div className="welcome-decoration">
            <div className="decoration-circle">
              <span>✦</span>
            </div>
          </div>

        </section>

        {/* STAT CARDS */}
        <section className="files-stats">

          <div className="stat-card">
            <div className="stat-icon purple-icon">▤</div>
            <div>
              <h3>{files.length}</h3>
              <p>Total Materials</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pink-icon">♥</div>
            <div>
              <h3>{favorites.length}</h3>
              <p>My Favorites</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue-icon">↓</div>
            <div>
              <h3>
                {Number(
                  localStorage.getItem(
                    `downloadCount_${studentRollNo}`
                  )
                ) || 0}
              </h3>
              <p>Downloads</p>
            </div>
          </div>

        </section>

        {/* MATERIAL SECTION */}
        <section className="materials-section">

          <div className="materials-heading">

            <div>
              <span className="section-eyebrow">
                RESOURCE LIBRARY
              </span>

              <h2>
                Learning Materials
              </h2>
            </div>

            <div className="materials-count">
              {filteredFiles.length} Resources
            </div>

          </div>

          {/* SEARCH */}
          <div className="files-search-wrapper">

            <span className="search-icon">⌕</span>

            <input
              type="text"
              className="files-search"
              placeholder="Search materials by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm && (
              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                ✕
              </button>
            )}

          </div>

          {/* FILTER TABS */}
          <div className="files-filter-row">

            <div className="category-filters">

              {categories.map(category => (
                <button
                  key={category}
                  className={`category-filter ${
                    selectedCategory === category ? "active" : ""
                  }`}
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowFavorites(false);
                  }}
                >
                  {category === "All Materials" ? "All Materials" : category}
                </button>
              ))}

            </div>

            <button
              className={`favorites-filter ${
                showFavorites ? "active" : ""
              }`}
              onClick={() => {
                setShowFavorites(!showFavorites);
                setSelectedCategory("All Materials");
              }}
            >
              ♥ My Favorites ({favorites.length})
            </button>

          </div>

          {/* LOADING */}
          {loading && (
            <div className="files-message">
              <div className="files-loader"></div>
              <p>Loading your learning materials...</p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="files-message">
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>
                Try Again
              </button>
            </div>
          )}

          {/* MATERIAL CARDS */}
          {!loading && !error && filteredFiles.length > 0 && (

            <div className="materials-grid">

              {filteredFiles.map(file => {

                const isFavorite = favorites.some(
                  item => item.id === file.id
                );

                const isNew = isNewMaterial(file.timestamp);

                return (

                  <article className="material-card" key={file.id}>

                    <div className="material-card-top">

                      <div className="file-type-icon">
                        <span>▤</span>
                        <small>{getFileType(file.title)}</small>
                      </div>

                      <div className="card-top-right">

                        {isNew && (
                          <span className="new-material-badge">
                            NEW
                          </span>
                        )}

                        <button
                          className={`card-favorite ${
                            isFavorite ? "favorited" : ""
                          }`}
                          onClick={() => toggleFavorite(file)}
                          title={
                            isFavorite
                              ? "Remove from favorites"
                              : "Add to favorites"
                          }
                        >
                          {isFavorite ? "♥" : "♡"}
                        </button>

                      </div>

                    </div>

                    <div className="material-card-content">

                      <span className="material-category">
                        {file.category || "General"}
                      </span>

                      <h3 title={file.title}>
                        {file.title}
                      </h3>

                      <p className="material-date">
                        <span>◷</span>
                        Uploaded: {formatDate(file.timestamp)}
                      </p>

                    </div>

                    <div className="material-card-actions">

                      <button
                        className="material-preview-btn"
                        onClick={() => handlePreview(file)}
                      >
                        <span>◉</span> Preview
                      </button>

                      <button
                        className="material-download-btn"
                        onClick={() => handleDownload(file)}
                      >
                        <span>↓</span> Download
                      </button>

                    </div>

                  </article>

                );

              })}

            </div>

          )}

          {/* EMPTY STATE */}
          {!loading && !error && filteredFiles.length === 0 && (

            <div className="empty-materials">

              <div className="empty-icon">▤</div>

              <h3>
                {showFavorites
                  ? "No favorite materials yet"
                  : "No materials found"}
              </h3>

              <p>
                {showFavorites
                  ? "Save your useful learning resources by clicking the heart icon."
                  : "Try another search term or select a different category."}
              </p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All Materials");
                  setShowFavorites(false);
                }}
              >
                View All Materials
              </button>

            </div>

          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="files-footer">

        <img
          src={developersLogo}
          alt="EduVault Developers"
          className="files-developers-logo"
        />

        <p className="footer-tagline">
          LEARN <span>•</span> SHARE <span>•</span> ACHIEVE
        </p>

        <p className="files-copyright">
          © {new Date().getFullYear()} EduVault. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
};

export default StudentFiles;
