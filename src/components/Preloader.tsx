
import { useEffect } from "react";
import "./Preloader.css";

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const letters = ["C", "I", "N", "B", "O", "O", "K"];

  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="preloader">
      <div className="preloader-center">

        {/* CINBOOK TITLE */}
        <h1 className="preloader-title">
          {letters.map((letter, index) => (
            <span
              key={index}
              style={{ animationDelay: `${index * 0.18}s` }}
            >
              {letter}
            </span>
          ))}
        </h1>

        {/* CINEMA FILM REEL */}
        <div className="cinema-filmstrip">

          {/* TOP FILM HOLES */}
          <div className="filmstrip-holes">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>

          {/* FILM FRAMES */}
          <div className="filmstrip-frames">
            {Array.from({ length: 6 }).map((_, i) => (
              <div className="film-frame" key={i} />
            ))}
          </div>

          {/* BOTTOM FILM HOLES */}
          <div className="filmstrip-holes bottom-holes">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>

          {/* MOVING WHEEL ON FILMSTRIP */}
          <div className="moving-reel-wheel">
            <svg
              viewBox="0 0 64 64"
              className="reel-wheel-icon"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="32"
                cy="32"
                r="29"
                fill="#171010"
                stroke="#ffffff"
                strokeWidth="3"
              />

              <circle cx="32" cy="32" r="5" fill="#e50914" />

              <circle cx="32" cy="13" r="6" fill="#eeeeee" />
              <circle cx="50" cy="26" r="6" fill="#eeeeee" />
              <circle cx="43" cy="47" r="6" fill="#eeeeee" />
              <circle cx="21" cy="47" r="6" fill="#eeeeee" />
              <circle cx="14" cy="26" r="6" fill="#eeeeee" />
            </svg>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Preloader;
