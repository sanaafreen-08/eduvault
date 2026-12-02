
import { useEffect, useRef, useState } from "react";
import "./IntroScreen.css";

export default function IntroScreen({ onFinish }) {
  const [leaving, setLeaving] = useState(false);
  const audioRef = useRef(null);
  const finished = useRef(false);

  const finishIntro = () => {
    if (finished.current) return;

    finished.current = true;
    setLeaving(true);

    if (audioRef.current) {
      audioRef.current.pause();
    }

    setTimeout(() => {
      onFinish();
    }, 1000);
  };

  useEffect(() => {
    const audio = audioRef.current;

    // Automatically attempt to play the intro sound.
    if (audio) {
      audio.volume = 0.8;
      audio.play().catch((error) => {
        console.log("Browser blocked automatic audio playback:", error);
      });
    }

    // Intro duration: approximately 9 seconds.
    const timer = setTimeout(finishIntro, 9000);

    return () => {
      clearTimeout(timer);
      audio?.pause();
    };
  }, []);

  return (
    <div className={`intro-screen ${leaving ? "is-leaving" : ""}`}>

      <audio
        ref={audioRef}
        src="/sounds/logo-reveal.mp3"
        preload="auto"
      />

      <div className="intro-stars"></div>
      <div className="intro-glow intro-glow-one"></div>
      <div className="intro-glow intro-glow-two"></div>

      <div className="intro-content">

        <div className="logo-reveal">
          <img
            src="/eduvault-logo.png"
            alt="EduVault Logo"
            className="intro-logo"
          />
        </div>

        <p className="intro-tagline">
          LEARN <span>•</span> SHARE <span>•</span> ACHIEVE
        </p>

        <p className="intro-subtitle">
          Your Knowledge. Your Universe.
        </p>

        <button
          className="intro-skip"
          onClick={finishIntro}
        >
          Skip Intro →
        </button>

      </div>
    </div>
  );
}
