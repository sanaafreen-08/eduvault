
import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LoginSelection from "./pages/LoginSelection";
import FacultyLogin from "./pages/FacultyLogin";
import StudentLogin from "./pages/StudentLogin";

import Navbar from "./components/Navbar";
import StudentNavbar from "./components/StudentNavbar";
import IntroScreen from "./components/IntroScreen";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import About from "./pages/About";
import Materials from "./pages/Materials";
import CategoryFiles from "./pages/CategoryFiles";
import Contact from "./pages/Contact";
import Messages from "./pages/Messages";

import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";
import StudentFiles from "./pages/StudentFiles";

import "./App.css";

// Keep ProtectedRoute outside App
function ProtectedRoute({ children, allowedRole }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const role = (localStorage.getItem("role") || "").toLowerCase();

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    if (role === "student") {
      return <Navigate to="/student-dashboard" replace />;
    }

    if (role === "faculty") {
      return <Navigate to="/dashboard" replace />;
    }

    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  const location = useLocation();

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const role = (localStorage.getItem("role") || "").toLowerCase();

  const [showIntro, setShowIntro] = useState(() => {
    return (
      location.pathname === "/" &&
      sessionStorage.getItem("eduvaultIntroSeen") !== "true"
    );
  });

  const handleIntroFinish = () => {
    sessionStorage.setItem("eduvaultIntroSeen", "true");
    setShowIntro(false);
  };

  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/select-role" ||
    location.pathname === "/faculty-login" ||
    location.pathname === "/student-login" ||
    location.pathname === "/dashboard" ||
    location.pathname === "/student-dashboard";

  const isFacultyPage =
    location.pathname === "/home" ||
    location.pathname === "/about" ||
    location.pathname === "/materials" ||
    location.pathname.startsWith("/materials/") ;
    

  const isStudentPage =
    location.pathname === "/student-profile" ||
    location.pathname === "/student-files" ||
    location.pathname === "/contact"||
     location.pathname === "/messages";

  return (
    <div className="layout">

      {isLoggedIn &&
        role === "faculty" &&
        !hideNavbar &&
        isFacultyPage && <Navbar />}

      {isLoggedIn &&
        role === "student" &&
        !hideNavbar &&
        isStudentPage && <StudentNavbar />}

      <div className="page-content">
        <Routes>

          <Route path="/" element={<LandingPage />} />
          <Route path="/select-role" element={<LoginSelection />} />
          <Route path="/faculty-login" element={<FacultyLogin />} />
          <Route path="/student-login" element={<StudentLogin />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRole="faculty">
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/home"
            element={
              <ProtectedRoute allowedRole="faculty">
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <About />
              </ProtectedRoute>
            }
          />

          <Route
            path="/materials"
            element={
              <ProtectedRoute allowedRole="faculty">
                <Materials />
              </ProtectedRoute>
            }
          />

          <Route
            path="/materials/:category"
            element={
              <ProtectedRoute allowedRole="faculty">
                <CategoryFiles />
              </ProtectedRoute>
            }
          />

          <Route
            path="/messages"
            element={
              <ProtectedRoute allowedRole="student">
                <Messages />
              </ProtectedRoute>
            }
          />

          <Route
            path="/contact"
            element={
              <ProtectedRoute allowedRole="student">
                <Contact />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute allowedRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student-profile"
            element={
              <ProtectedRoute allowedRole="student">
                <StudentProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student-files"
            element={
              <ProtectedRoute allowedRole="student">
                <StudentFiles />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </div>

      {showIntro && location.pathname === "/" && (
        <IntroScreen onFinish={handleIntroFinish} />
      )}

    </div>
  );
}

export default App;
