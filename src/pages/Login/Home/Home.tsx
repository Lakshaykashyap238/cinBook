
import Navbar from "../../../components/Navbar";
import HeroBanner from "../../../components/HeroBanner/HeroBanner";
import Marquee from "../../../components/Marquee/Marquee";
import MovieSection from "../../../components/MovieSection/MovieSection";

import type { Movie } from "../../../App";

import "./Home.css";

interface HomeProps {
  userName?: string;
  onMovieSelect: (movie: Movie) => void;
  onLogout: () => void;
  onChangeLanguage: () => void;
}

const Home = ({
  userName = "User",
  onMovieSelect,
  onLogout,
  onChangeLanguage,
}: HomeProps) => {
  return (
    <div className="home-page">

      {/* TOP NAVIGATION */}

      <Navbar
        userName={userName}
        onLogout={onLogout}
        onChangeLanguage={onChangeLanguage}
      />

      {/* HOMEPAGE CONTENT */}

      <main>
        <HeroBanner />

        <Marquee />

        <MovieSection
          onMovieSelect={onMovieSelect}
        />
      </main>

      {/* HOMEPAGE FOOTER */}

      <footer className="home-footer">
        <div className="footer-logo">
          <span>CIN</span>BOOK
        </div>

        <p>
          Your Universe of Movies & Entertainment.
        </p>

        <span className="footer-copyright">
          © 2026 CINBOOK. All Rights Reserved.
        </span>
      </footer>

    </div>
  );
};

export default Home;
