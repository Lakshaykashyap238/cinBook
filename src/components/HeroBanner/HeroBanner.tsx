
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Ticket,
  Play,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import "./HeroBanner.css";

const banners = [
  {
    title: "DUNE: PART TWO",
    description:
      "A journey beyond imagination. Witness the epic battle for the future of Arrakis.",
    hindiDescription:
      "कल्पनाओं से परे एक सफर। अराकिस के भविष्य के लिए एक महायुद्ध का अनुभव करें।",
    image:
      "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    tag: "SCI-FI • ADVENTURE",
  },
  {
    title: "OPPENHEIMER",
    description:
      "The story of the man who changed the world forever.",
    hindiDescription:
      "उस इंसान की कहानी जिसने हमेशा के लिए दुनिया बदल दी।",
    image:
      "https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    tag: "DRAMA • HISTORY",
  },
  {
    title: "AVATAR: THE WAY OF WATER",
    description:
      "Return to Pandora and experience a breathtaking world.",
    hindiDescription:
      "पैंडोरा की दुनिया में लौटें और एक शानदार अनुभव का आनंद लें।",
    image:
      "https://image.tmdb.org/t/p/original/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
    tag: "FANTASY • ADVENTURE",
  },
];

interface HeroBannerProps {
  onBook?: (movieTitle: string) => void;
}

const HeroBanner = ({ onBook }: HeroBannerProps) => {
  const { language, t } = useLanguage();

  const [activeIndex, setActiveIndex] = useState(0);

  const current = banners[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  const previous = () => {
    setActiveIndex((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    );
  };

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  };

  const openTrailer = () => {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(
      current.title + " official trailer"
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="top"
      className="cin-hero"
      style={{
        backgroundImage: `url("${current.image}")`,
      }}
    >
      <div className="cin-hero-overlay" />

      <div className="cin-hero-content">
        <span className="cin-hero-tag">
          <span className="cin-live-dot" />
          {t("featured")}
        </span>

        <p className="cin-hero-brand">
          CINBOOK ORIGINAL EXPERIENCE
        </p>

        <h1>{current.title}</h1>

        <p className="cin-hero-category">
          {current.tag}
        </p>

        <p className="cin-hero-description">
          {language === "Hindi"
            ? current.hindiDescription
            : current.description}
        </p>

        <div className="cin-hero-buttons">
          <button
            className="cin-book-button"
            onClick={() => onBook?.(current.title)}
          >
            <Ticket size={19} />
            {t("bookTickets")}
          </button>

          <button
            className="cin-trailer-button"
            onClick={openTrailer}
          >
            <Play size={18} />
            {t("watchTrailer")}
          </button>
        </div>
      </div>

      {/* Previous button */}
      <button
        className="cin-hero-arrow cin-hero-prev"
        onClick={previous}
        aria-label="Previous banner"
      >
        <ChevronLeft size={25} />
      </button>

      {/* Next button */}
      <button
        className="cin-hero-arrow cin-hero-next"
        onClick={next}
        aria-label="Next banner"
      >
        <ChevronRight size={25} />
      </button>

      {/* Slider indicators */}
      <div className="cin-hero-dots">
        {banners.map((banner, index) => (
          <button
            key={banner.title}
            className={
              activeIndex === index ? "active" : ""
            }
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Bottom gradient */}
      <div className="cin-hero-bottom" />

    </section>
  );
};

export default HeroBanner;
