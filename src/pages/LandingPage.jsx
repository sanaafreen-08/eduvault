
import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  return (
    <div className="landing-page">

      {/* BACKGROUND EFFECTS */}
      <div className="page-background">
        <div className="ambient-glow glow-left"></div>
        <div className="ambient-glow glow-right"></div>
        <div className="ambient-glow glow-bottom"></div>
        <div className="background-grid"></div>
      </div>

      {/* NAVBAR */}
      <nav className="landing-navbar">
        <Link to="/" className="landing-brand">
          <img src="/eduvault-logo.png" alt="EduVault" />
          <span>EduVault</span>
        </Link>

        <div className="landing-nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#features">Explore</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>

        <div className="navbar-actions">
          <Link to="/select-role" className="nav-login">
            Login
          </Link>
          <Link to="/select-role" className="nav-get-started">
            Get Started <span>↗</span>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="landing-hero" id="home">

        <div className="hero-content">
          <div className="hero-label">
            <span className="hero-label-dot"></span>
            KNOWLEDGE. COMMUNITY. GROWTH.
          </div>

          <h1>
            Welcome to
            <span className="hero-title-gradient">EduVault.</span>
            <span className="hero-title-light">
              Your knowledge,
              <br />
              all in one place.
            </span>
          </h1>

          <p className="hero-description">
            Discover, access and share academic resources
            in one simple place. Connect with a learning
            community and make every study moment count.
          </p>

          <div className="hero-buttons">
            <Link to="/select-role" className="primary-hero-btn">
              Explore Resources <span>→</span>
            </Link>

            <a href="#features" className="secondary-hero-btn">
              Discover More <span>↓</span>
            </a>
          </div>

          <div className="hero-note">
            <span className="note-sparkle">✦</span>
            Learn <i>•</i> Share <i>•</i> Achieve
          </div>
        </div>

        {/* HERO ILLUSTRATION */}
        <div className="hero-visual">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>
          <div className="hero-visual-glow"></div>

          <div className="visual-spark spark-one">✦</div>
          <div className="visual-spark spark-two">✧</div>
          <div className="visual-spark spark-three">✦</div>
          <div className="visual-spark spark-four">·</div>

          <div className="floating-education floating-book">
            <span>📖</span>
          </div>

          

          <div className="floating-education floating-play">
            <span>▶</span>
          </div>

          <div className="book-scene">
            <div className="book-stack">
              <div className="book book-bottom">
                <span></span>
              </div>
              <div className="book book-middle">
                <span></span>
              </div>
              <div className="book book-top">
                <span></span>
              </div>
            </div>

            <div className="graduation-cap">
              <div className="cap-top"></div>
              <div className="cap-base"></div>
              <div className="cap-tassel"></div>
            </div>

            <div className="scene-reflection"></div>
          </div>

          <div className="floating-info info-top">
            <div className="info-icon">📚</div>
            <div>
              <strong>Study Materials</strong>
              <small>All in one place</small>
            </div>
          </div>

          <div className="floating-info info-bottom">
            <div className="info-icon blue-icon">☁</div>
            <div>
              <strong>Learn Anywhere</strong>
              <small>Access with ease</small>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="feature-strip" id="features">
        <div className="feature-strip-card">
          <div className="strip-icon purple-strip">▤</div>
          <div>
            <h3>Upload Notes</h3>
            <p>Share your study materials</p>
          </div>
        </div>

        <div className="feature-strip-card">
          <div className="strip-icon blue-strip">⌕</div>
          <div>
            <h3>Explore Resources</h3>
            <p>Find useful learning content</p>
          </div>
        </div>

        <div className="feature-strip-card">
          <div className="strip-icon pink-strip">♧</div>
          <div>
            <h3>Share Knowledge</h3>
            <p>Learn and grow together</p>
          </div>
        </div>

        <div className="feature-strip-card">
          <div className="strip-icon cyan-strip">ϟ</div>
          <div>
            <h3>Access Anytime</h3>
            <p>Learn at your own pace</p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="landing-features">
        <div className="section-heading">
          <span className="section-eyebrow">BUILT FOR BETTER LEARNING</span>
          <h2>
            Everything you need.
            <br />
            <span>One learning space.</span>
          </h2>
          <p>
            EduVault makes academic resource discovery
            and sharing simple, convenient and accessible.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card feature-card-purple">
            <div className="feature-card-top">
              <div className="feature-icon">📚</div>
              <span className="feature-number">01</span>
            </div>
            <h3>Study Materials</h3>
            <p>
              Access academic notes, presentations,
              PDFs and other useful learning resources.
            </p>
            <div className="feature-card-line"></div>
          </div>

          <div className="feature-card feature-card-blue">
            <div className="feature-card-top">
              <div className="feature-icon">☁️</div>
              <span className="feature-number">02</span>
            </div>
            <h3>Easy Resource Sharing</h3>
            <p>
              Upload and share learning materials
              through one convenient platform.
            </p>
            <div className="feature-card-line"></div>
          </div>

          <div className="feature-card feature-card-pink">
            <div className="feature-card-top">
              <div className="feature-icon">🎓</div>
              <span className="feature-number">03</span>
            </div>
            <h3>Faculty & Students</h3>
            <p>
              Bring educators and learners together
              through a shared academic space.
            </p>
            <div className="feature-card-line"></div>
          </div>

          <div className="feature-card feature-card-cyan">
            <div className="feature-card-top">
              <div className="feature-icon">🔎</div>
              <span className="feature-number">04</span>
            </div>
            <h3>Quick Discovery</h3>
            <p>
              Find the resources you need and
              organize your learning more easily.
            </p>
            <div className="feature-card-line"></div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-eyebrow">SIMPLE BY DESIGN</span>
          <h2>
            How EduVault <span>works.</span>
          </h2>
          <p>
            Your learning journey is just three simple steps away.
          </p>
        </div>

        <div className="steps-container">

          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-icon step-purple">♙</div>
            <h3>Create an Account</h3>
            <p>
              Join EduVault and become part of
              a growing learning community.
            </p>
          </div>

          <div className="step-connector">⟶</div>

          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-icon step-blue">▣</div>
            <h3>Explore & Share</h3>
            <p>
              Discover helpful resources or
              share your own knowledge.
            </p>
          </div>

          <div className="step-connector">⟶</div>

          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-icon step-pink">🏆</div>
            <h3>Learn & Grow</h3>
            <p>
              Make learning easier and keep
              moving towards your goals.
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT / CTA */}
      <section className="landing-cta" id="about">
        <div className="cta-glow"></div>

        <div className="cta-content">
          <span className="section-eyebrow">
            YOUR LEARNING JOURNEY STARTS HERE
          </span>

          <h2>
            More than a platform.
            <br />
            <span>A community to grow.</span>
          </h2>

          <p>
            Make every learning resource count.
            Discover a better way to learn, share and achieve
            with EduVault.
          </p>

          <Link to="/select-role" className="cta-button">
            Get Started <span>↗</span>
          </Link>
        </div>

        <div className="cta-art">
          <div className="cta-art-orbit"></div>
          <div className="cta-art-glow"></div>
          <div className="cta-art-book">📖</div>
          <div className="cta-art-spark spark-a">✦</div>
          <div className="cta-art-spark spark-b">✧</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="footer-main">
          <Link to="/" className="footer-brand">
            <img src="/eduvault-logo.png" alt="EduVault" />
            <span>EduVault</span>
          </Link>

          <p>Learn <i>•</i> Share <i>•</i> Achieve</p>

          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </div>

        <div className="footer-bottom">
          <small>
            © {new Date().getFullYear()} EduVault. All rights reserved.
          </small>
          <small>Made for a better learning experience.</small>
        </div>
      </footer>

    </div>
  );
}

export default LandingPage;
