
import { useMemo, useState } from "react";
import {
  Search,
  Star,
  Clock3,
  Ticket,
  Info,
  X,
  CalendarDays,
  Clapperboard,
  ChevronRight,
  Film,
  RotateCcw,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import "./MovieSection.css";

export interface Movie {
  id: number;
  title: string;
  poster: string;
  backdrop: string;
  rating: string;
  duration: string;
  genre: string;
  releaseDate: string;
  language: string;
  status: "now" | "upcoming";
  description: string;
  hindiDescription: string;
}

const movies: Movie[] = [
  {
    id: 1,
    title: "Dune: Part Two",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    rating: "8.5",
    duration: "166",
    genre: "Action",
    releaseDate: "2024",
    language: "English",
    status: "now",
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    hindiDescription: "पॉल एट्राइड्स अपने परिवार को नष्ट करने वालों से बदला लेने के लिए चानी और फ्रीमेन के साथ मिलकर संघर्ष करता है।",
  },
  {
    id: 2,
    title: "Oppenheimer",
    poster: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    rating: "8.3",
    duration: "180",
    genre: "Drama",
    releaseDate: "2023",
    language: "English",
    status: "now",
    description: "The story of J. Robert Oppenheimer and his role in developing the atomic bomb.",
    hindiDescription: "जे. रॉबर्ट ओपेनहाइमर की कहानी और परमाणु बम के निर्माण में उनकी भूमिका।",
  },
  {
    id: 3,
    title: "Avatar: The Way of Water",
    poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
    rating: "7.6",
    duration: "192",
    genre: "Action",
    releaseDate: "2022",
    language: "English",
    status: "now",
    description: "Jake Sully and Neytiri protect their family while exploring the oceans of Pandora.",
    hindiDescription: "जेक सुली और नेतिरी पैंडोरा के महासागरों की खोज करते हुए अपने परिवार की रक्षा करते हैं।",
  },
  {
    id: 4,
    title: "Jawan",
    poster: "https://image.tmdb.org/t/p/w500/jFt1gS4BGHlK8xt76Y81Alp4dbt.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/9DeM8Zs9v9FfYt3jz8F5L7hY8ZJ.jpg",
    rating: "7.0",
    duration: "169",
    genre: "Action",
    releaseDate: "2023",
    language: "Hindi",
    status: "now",
    description: "A high-octane action thriller about a man fighting for justice and social change.",
    hindiDescription: "न्याय और सामाजिक बदलाव के लिए लड़ने वाले एक व्यक्ति की एक्शन से भरपूर कहानी।",
  },
  {
    id: 5,
    title: "Pathaan",
    poster: "https://image.tmdb.org/t/p/w500/arf00BkwvXo0CFv9eDe3uY5tJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/8rpDcsfLJypbO6vREc0547VKqEv.jpg",
    rating: "5.8",
    duration: "146",
    genre: "Action",
    releaseDate: "2023",
    language: "Hindi",
    status: "now",
    description: "An Indian intelligence agent returns to stop a dangerous threat against his country.",
    hindiDescription: "एक भारतीय खुफिया एजेंट अपने देश पर मंडराते खतरनाक खतरे को रोकने के लिए वापस लौटता है।",
  },
  {
    id: 6,
    title: "Animal",
    poster: "https://image.tmdb.org/t/p/w500/hr9rjR3J0xBBKmlJ4n3gHId9ccx.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg",
    rating: "6.2",
    duration: "201",
    genre: "Drama",
    releaseDate: "2023",
    language: "Hindi",
    status: "now",
    description: "A turbulent father-son relationship unfolds into an intense story of obsession and revenge.",
    hindiDescription: "एक पिता और बेटे का जटिल रिश्ता जुनून और बदले की एक गहन कहानी में बदल जाता है।",
  },
  {
    id: 7,
    title: "The Batman",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
    rating: "7.8",
    duration: "176",
    genre: "Thriller",
    releaseDate: "2022",
    language: "English",
    status: "upcoming",
    description: "Batman investigates corruption in Gotham City while facing a mysterious criminal.",
    hindiDescription: "बैटमैन गोथम सिटी में भ्रष्टाचार की जांच करते हुए एक रहस्यमयी अपराधी का सामना करता है।",
  },
  {
    id: 8,
    title: "Interstellar",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    rating: "8.7",
    duration: "169",
    genre: "Drama",
    releaseDate: "2014",
    language: "English",
    status: "upcoming",
    description: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.",
    hindiDescription: "खोजकर्ताओं की एक टीम मानवता के भविष्य की तलाश में आकाशगंगा से परे यात्रा करती है।",
  },
];

type FilterType = "all" | "now" | "upcoming";
type GenreType = "all" | "Action" | "Drama" | "Comedy" | "Thriller";

interface MovieSectionProps {
  onMovieSelect: (movie: Movie) => void;
}

const MovieSection = ({ onMovieSelect }: MovieSectionProps) => {
  const { language, t } = useLanguage();

  const [activeFilter, setActiveFilter] = useState<FilterType>("now");
  const [activeGenre, setActiveGenre] = useState<GenreType>("all");
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [imageErrors, setImageErrors] = useState<number[]>([]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesStatus =
        activeFilter === "all" ||
        (activeFilter === "now" && movie.status === "now") ||
        (activeFilter === "upcoming" && movie.status === "upcoming");

      const matchesGenre =
        activeGenre === "all" || movie.genre === activeGenre;

      const matchesSearch = movie.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchesStatus && matchesGenre && matchesSearch;
    });
  }, [activeFilter, activeGenre, search]);

  const getMovieImage = (movie: Movie) => {
    return imageErrors.includes(movie.id)
      ? movie.poster
      : movie.poster;
  };

  const handleImageError = (movieId: number) => {
    setImageErrors((previous) =>
      previous.includes(movieId) ? previous : [...previous, movieId]
    );
  };

  const handleBook = (movie: Movie) => {
    if (movie.status !== "now") return;

    setSelectedMovie(null);
    onMovieSelect(movie);
  };

  const resetFilters = () => {
    setSearch("");
    setActiveGenre("all");
    setActiveFilter("all");
  };

  const closeModal = () => setSelectedMovie(null);

  const getGenreLabel = (genre: GenreType) => {
    if (genre === "all") return t("allMovies");
    if (genre === "Action") return t("action");
    if (genre === "Drama") return t("drama");
    if (genre === "Comedy") return t("comedy");
    return t("thriller");
  };

  return (
    <section className="cin-movies-section" id="movies">

      {/* Header */}
      <div className="cin-movies-header">
        <div>
          <span className="cin-section-eyebrow">
            <Clapperboard size={15} />
            CINBOOK COLLECTION
          </span>

          <h2>
            {activeFilter === "upcoming"
              ? t("comingSoon")
              : t("nowShowing")}
          </h2>

          <p>{t("discover")}</p>
        </div>

        {/* Search */}
        <div className="cin-movie-search">
          <Search size={19} />

          <input
            type="search"
            placeholder={t("searchMovies")}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search movies"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Status Tabs */}
      <div className="cin-movie-tabs">
        {(["now", "upcoming", "all"] as FilterType[]).map((filter) => (
          <button
            type="button"
            key={filter}
            className={activeFilter === filter ? "active" : ""}
            onClick={() => setActiveFilter(filter)}
          >
            {filter === "now"
              ? t("nowShowing")
              : filter === "upcoming"
                ? t("comingSoon")
                : t("allMovies")}
          </button>
        ))}
      </div>

      {/* Genre Filters */}
      <div className="cin-genre-filters">
        {(["all", "Action", "Drama", "Comedy", "Thriller"] as GenreType[]).map(
          (genre) => (
            <button
              type="button"
              key={genre}
              className={activeGenre === genre ? "active" : ""}
              onClick={() => setActiveGenre(genre)}
            >
              {getGenreLabel(genre)}
            </button>
          )
        )}
      </div>

      {/* Movie Grid */}
      {filteredMovies.length > 0 ? (
        <div className="cin-movie-grid">
          {filteredMovies.map((movie) => (
            <article className="cin-movie-card" key={movie.id}>
              <div className="cin-movie-poster">

                {/* Poster image */}
                <img
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  loading="lazy"
                  onError={() => handleImageError(movie.id)}
                />

                {/* Image overlay */}
                <div className="cin-poster-overlay" />

                <span className="cin-movie-status">
                  {movie.status === "now"
                    ? t("nowShowing")
                    : t("comingSoon")}
                </span>

                <div className="cin-movie-hover">
                  <button
                    type="button"
                    onClick={() => setSelectedMovie(movie)}
                  >
                    <Info size={17} />
                    {t("viewDetails")}
                  </button>
                </div>
              </div>

              {/* Movie information */}
              <div className="cin-movie-info">
                <div className="cin-movie-title-row">
                  <h3>{movie.title}</h3>

                  <span className="cin-movie-rating">
                    <Star size={13} fill="currentColor" />
                    {movie.rating}
                  </span>
                </div>

                <p className="cin-movie-meta">
                  {movie.genre} <span>•</span> {movie.language}
                </p>

                <div className="cin-movie-bottom">
                  <span className="cin-movie-duration">
                    <Clock3 size={13} />
                    {movie.duration} {t("minutes")}
                  </span>

                  <button
                    type="button"
                    className="cin-card-book"
                    disabled={movie.status !== "now"}
                    onClick={() => handleBook(movie)}
                  >
                    <Ticket size={15} />
                    {movie.status === "now"
                      ? t("bookTickets")
                      : t("comingSoon")}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="cin-no-movies">
          <Film size={40} />
          <h3>{t("noMovies")}</h3>
          <p>No movies match your search or selected filters.</p>

          <button type="button" onClick={resetFilters}>
            <RotateCcw size={16} />
            Reset Filters
          </button>
        </div>
      )}

      {/* Results */}
      <p className="cin-results-count">
        {filteredMovies.length} {t("movies")}
      </p>

      {/* Movie Details Modal */}
      {selectedMovie && (
        <div
          className="cin-movie-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="cin-movie-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedMovie.title}
            onClick={(event) => event.stopPropagation()}
            style={{
              backgroundImage: `
                linear-gradient(
                  90deg,
                  rgba(10, 12, 22, 0.98) 10%,
                  rgba(10, 12, 22, 0.86) 60%,
                  rgba(10, 12, 22, 0.55) 100%
                ),
                url("${selectedMovie.backdrop}")
              `,
            }}
          >
            <button
              type="button"
              className="cin-modal-close"
              onClick={closeModal}
              aria-label="Close movie details"
            >
              <X size={23} />
            </button>

            <div className="cin-modal-content">
              <span className="cin-modal-label">
                CINBOOK MOVIE DETAILS
              </span>

              <h2>{selectedMovie.title}</h2>

              <div className="cin-modal-meta">
                <span>
                  <Star size={15} fill="currentColor" />
                  {selectedMovie.rating}
                </span>

                <span>
                  <Clock3 size={15} />
                  {selectedMovie.duration} {t("minutes")}
                </span>

                <span>
                  <CalendarDays size={15} />
                  {selectedMovie.releaseDate}
                </span>
              </div>

              <p className="cin-modal-description">
                {language === "Hindi"
                  ? selectedMovie.hindiDescription
                  : selectedMovie.description}
              </p>

              <div className="cin-modal-details">
                <p>
                  <strong>{t("genre")}:</strong> {selectedMovie.genre}
                </p>

                <p>
                  <strong>{t("language")}:</strong> {selectedMovie.language}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {selectedMovie.status === "now"
                    ? t("nowShowing")
                    : t("comingSoon")}
                </p>
              </div>

              <button
                type="button"
                className="cin-book-button cin-modal-book"
                disabled={selectedMovie.status !== "now"}
                onClick={() => handleBook(selectedMovie)}
              >
                <Ticket size={18} />
                {selectedMovie.status === "now"
                  ? t("bookTickets")
                  : t("comingSoon")}
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MovieSection;
