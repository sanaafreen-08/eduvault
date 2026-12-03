
import { useEffect, useRef, useState } from "react";
import "./IntroScreen.css";

export default function IntroScreen({ onFinish }) {
  const [leaving, setLeaving] = useState(false);
  const [soundPlaying, setSoundPlaying] = useState(false);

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

  const handleSoundClick = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    // Restart the sound if it has already finished.
    if (audio.ended) {
      audio.currentTime = 0;
    }

    try {
      await audio.play();
    } catch (error) {
      console.error("Unable to play intro sound:", error);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = 0.8;

      audio.play().catch((error) => {
        console.log("Automatic audio playback was blocked:", error);
      });
    }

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
        onPlay={() => setSoundPlaying(true)}
        onPause={() => setSoundPlaying(false)}
        onEnded={() => setSoundPlaying(false)}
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
          className="intro-listen-button"
          onClick={handleSoundClick}
          type="button"
        >
          {soundPlaying ? "Ⅱ  Pause Sound" : "♫  Play Intro Sound"}
        </button>

        <button
          className="intro-skip"
          onClick={finishIntro}
          type="button"
        >
          Skip Intro →
        </button>

      </div>
    </div>
  );
}
