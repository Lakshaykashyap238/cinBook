
import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  Info,
  Menu,
  Play,
  Search,
  Ticket,
  UserRound,
  X,
} from "lucide-react";

import "./seatBooking.css";

interface MovieInfo {
  title: string;
  poster?: string;
  year?: string;
  duration?: string;
  genre?: string;
  description?: string;
  imdb?: string;
  letterboxd?: string;
  criticScore?: string;
}

interface SeatBookingProps {
  movie?: Partial<MovieInfo>;
  onBack?: () => void;
}

type SeatStatus = "available" | "booked" | "selected";

const defaultMovie: MovieInfo = {
  title: "Zootopia 2",
  year: "2025",
  duration: "2hr 45min",
  genre: "Animation · Adventure · Comedy",
  description:
    "Detectives Judy Hopps and Nick Wilde find themselves on the twisting trail of a mysterious reptile who turns the mammal metropolis of Zootopia upside down.",
  imdb: "7.7/10",
  letterboxd: "3.8/5",
  criticScore: "91%",
};

const dates = Array.from({ length: 7 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() + index);

  return {
    date,
    day: date.toLocaleDateString("en-US", { weekday: "short" }),
    number: date.getDate(),
  };
});

const showTimes = [
  "11:45 AM",
  "1:20 PM",
  "4:45 PM",
  "10:20 PM",
];

const rows = ["G", "F", "E", "D", "C", "B", "A"];
const seatsPerRow = 16;

const bookedSeats = [
  "G-3", "G-8", "G-12",
  "F-5", "F-11",
  "E-2", "E-7", "E-15",
  "D-3", "D-4", "D-5", "D-7", "D-8", "D-11",
  "C-5", "C-9", "C-12",
  "B-6", "B-7", "B-8", "B-9",
  "A-10", "A-11", "A-12",
];

const getSeatPrice = (row: string) => {
  if (["G", "F"].includes(row)) return 150;
  if (["E", "D", "C"].includes(row)) return 180;
  return 220;
};

const SeatBooking = ({ movie, onBack }: SeatBookingProps) => {
  const activeMovie = {
    ...defaultMovie,
    ...movie,
  };

  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTime, setSelectedTime] = useState(showTimes[0]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [lockedSeats, setLockedSeats] = useState<string[]>([]);
  const [holdSeconds, setHoldSeconds] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [favorite, setFavorite] = useState(false);
const [confirmedSeats, setConfirmedSeats] = useState<string[]>([]);
  const total = useMemo(() => {
    return selectedSeats.reduce((sum, seat) => {
      const row = seat.split("-")[0];
      return sum + getSeatPrice(row);
    }, 0);
  }, [selectedSeats]);

  const convenienceFee = selectedSeats.length ? 30 : 0;
  const grandTotal = total + convenienceFee;

  const sortedSeats = useMemo(() => {
    return [...selectedSeats].sort((a, b) => {
      const rowA = a.split("-")[0];
      const rowB = b.split("-")[0];

      if (rowA !== rowB) return rows.indexOf(rowB) - rows.indexOf(rowA);

      return Number(a.split("-")[1]) - Number(b.split("-")[1]);
    });
  }, [selectedSeats]);

  useEffect(() => {
    if (selectedSeats.length === 0) {
      setHoldSeconds(0);
      setLockedSeats([]);
      return;
    }

    setLockedSeats(selectedSeats);
    setHoldSeconds(300);

    const timer = window.setInterval(() => {
      setHoldSeconds((previous) => {
        if (previous <= 1) {
          setSelectedSeats([]);
          setLockedSeats([]);
          window.clearInterval(timer);
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
    // Restart the hold timer when seat selection changes.
  }, [selectedSeats]);

  const formattedTimer = `${String(Math.floor(holdSeconds / 60)).padStart(
    2,
    "0"
  )}:${String(holdSeconds % 60).padStart(2, "0")}`;

const toggleSeat = (seatId: string) => {
  if (bookedSeats.includes(seatId)) return;

  if (selectedSeats.includes(seatId)) {
    setSelectedSeats((previous) =>
      previous.filter((seat) => seat !== seatId)
    );
    return;
  }

  if (lockedSeats.includes(seatId)) return;

  if (selectedSeats.length >= 8) {
    alert("You can select a maximum of 8 seats.");
    return;
  }

  setSelectedSeats((previous) => [...previous, seatId]);
};
  const handleTimeChange = (time: string) => {
    setSelectedTime(time);
    setSelectedSeats([]);
    setLockedSeats([]);
    setHoldSeconds(0);
  };

  const handleDateChange = (index: number) => {
    setSelectedDate(index);
    setSelectedSeats([]);
    setLockedSeats([]);
    setHoldSeconds(0);
  };

  const handleBooking = () => {
    if (!selectedSeats.length) return;
    setShowCheckout(true);
  };

  const confirmBooking = () => {
    setConfirmedSeats((previous) => [
  ...previous,
  ...selectedSeats,
]);
    const id = `CB${Date.now().toString().slice(-8)}`;

    setBookingId(id);
    setBookingSuccess(true);
    setShowCheckout(false);
  };

  const closeSuccess = () => {
    setBookingSuccess(false);
    setSelectedSeats([]);
    setLockedSeats([]);
    setHoldSeconds(0);
  };

  const renderSeat = (row: string, seatNumber: number) => {
    const seatId = `${row}-${seatNumber}`;

  
const status: SeatStatus =
  bookedSeats.includes(seatId) || confirmedSeats.includes(seatId)
    ? "booked"
    : selectedSeats.includes(seatId)
      ? "selected"
      : "available";
    return (
      <button
        key={seatId}
        type="button"
        className={`cinema-seat ${status}`}
        onClick={() => toggleSeat(seatId)}
        disabled={status === "booked"}
        title={`${seatId} · ₹${getSeatPrice(row)} · ${status}`}
        aria-label={`Row ${row}, seat ${seatNumber}, ${status}`}
      >
        {seatNumber}
      </button>
    );
  };

  return (
    <main className="cinebook-page">
      <div className="cinebook-background-glow" />

      <section className="booking-dashboard">
        {/* TOP NAVIGATION */}

        <header className="booking-header">
          <div className="booking-header-left">
            <button className="header-icon" aria-label="Menu">
              <Menu size={17} />
            </button>

            <button
              className="header-icon"
              onClick={onBack}
              aria-label="Back"
              title="Back to movies"
            >
              <ChevronLeft size={17} />
            </button>

            <button className="header-filter">
              New <ChevronDown size={13} />
            </button>

            <button className="header-filter">
              From ₹150 <X size={12} />
            </button>

            <button className="header-filter active-filter">
              {activeMovie.title} <X size={12} />
            </button>
          </div>

          <h2 className="cinebook-logo">
            Cine<span>Book</span>
          </h2>

          <div className="booking-header-right">
            <button className="header-icon" aria-label="Language">
              <span className="language-symbol">EN</span>
            </button>

            <button
              className="header-icon"
              aria-label="Search"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search size={16} />
            </button>

            <button
              className={`header-icon ${favorite ? "favorite-active" : ""}`}
              aria-label="Favorite"
              onClick={() => setFavorite(!favorite)}
            >
              <Heart size={16} fill={favorite ? "currentColor" : "none"} />
            </button>

            <button className="profile-button" aria-label="Profile">
              <UserRound size={17} />
            </button>
          </div>
        </header>

        {searchOpen && (
          <div className="booking-search">
            <Search size={16} />
            <input placeholder="Search movies..." autoFocus />
            <button onClick={() => setSearchOpen(false)} aria-label="Close search">
              <X size={16} />
            </button>
          </div>
        )}

        {/* DATE SELECTOR */}

        <section className="date-selector">
          <div className="date-calendar-icon">
            <CalendarDays size={17} />
          </div>

          <div className="date-list">
            {dates.map((item, index) => (
              <button
                key={item.date.toISOString()}
                className={`date-item ${
                  selectedDate === index ? "date-active" : ""
                }`}
                onClick={() => handleDateChange(index)}
              >
                <span>{item.day}</span>
                <strong>{item.number}</strong>
              </button>
            ))}
          </div>

          <div className="date-arrows">
            <button
              aria-label="Next date"
              onClick={() =>
                handleDateChange(Math.min(selectedDate + 1, dates.length - 1))
              }
            >
              <ChevronRight size={16} />
            </button>

            <button
              aria-label="Previous date"
              onClick={() => handleDateChange(Math.max(selectedDate - 1, 0))}
            >
              <ChevronLeft size={16} />
            </button>
          </div>
        </section>

        {/* MAIN BOOKING AREA */}

        <div className="booking-main">
          {/* LEFT MOVIE INFORMATION */}

          <section className="movie-information">
            <div className="movie-details-card">
              <div className="movie-poster">
                {activeMovie.poster ? (
                  <img src={activeMovie.poster} alt={activeMovie.title} />
                ) : (
                  <div className="poster-placeholder">
                    <FilmIcon />
                    <strong>{activeMovie.title}</strong>
                    <span>CINEMA EXPERIENCE</span>
                  </div>
                )}

                <button
                  className="poster-play-button"
                  aria-label="Play trailer"
                  onClick={() =>
                    alert("Trailer feature can be connected to a video URL.")
                  }
                >
                  <Play size={17} fill="currentColor" />
                </button>
              </div>

              <div className="movie-info-content">
                <div className="movie-heading-row">
                  <h1>{activeMovie.title}</h1>
                  <span className="movie-quality">2D</span>
                </div>

                <p className="movie-meta">
                  {activeMovie.year} · {activeMovie.duration}
                </p>

                <p className="movie-description">
                  {activeMovie.description}
                </p>

                <p className="movie-genre">{activeMovie.genre}</p>

                <div className="movie-ratings">
                  <div>
                    <span>IMDb</span>
                    <strong>{activeMovie.imdb}</strong>
                  </div>

                  <div>
                    <span>Letterboxd</span>
                    <strong>{activeMovie.letterboxd}</strong>
                  </div>

                  <div>
                    <span>Critic Score</span>
                    <strong>{activeMovie.criticScore}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="movie-divider" />

            {/* SHOW TIME */}

            <div className="booking-section-heading">
              <span>
                <Clock3 size={13} /> Selected Time
              </span>
              <span className="selected-date-label">
                {dates[selectedDate].day}, {dates[selectedDate].number}
              </span>
            </div>

            <div className="showtime-list">
              {showTimes.map((time) => (
                <button
                  key={time}
                  className={`showtime-button ${
                    selectedTime === time ? "showtime-active" : ""
                  }`}
                  onClick={() => handleTimeChange(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="movie-divider" />

            {/* SELECTED SEATS */}

            <div className="booking-section-heading">
              <span>
                <Ticket size={13} /> Selected Tickets
              </span>

              {selectedSeats.length > 0 && (
                <span className="seat-limit">
                  {selectedSeats.length}/8
                </span>
              )}
            </div>

            <div className="selected-ticket-list">
              {sortedSeats.length === 0 ? (
                <div className="empty-ticket">
                  <Info size={15} />
                  <span>Select seats from the seating layout</span>
                </div>
              ) : (
                sortedSeats.map((seat) => {
                  const [row, number] = seat.split("-");

                  return (
                    <div className="selected-ticket" key={seat}>
                      <div className="ticket-seat-name">
                        <strong>{row}</strong>
                        <span>Row</span>
                      </div>

                      <div className="ticket-seat-name">
                        <strong>{number}</strong>
                        <span>Seat</span>
                      </div>

                      <div className="ticket-price">
                        ₹{getSeatPrice(row)}
                      </div>

                      <button
                        className="remove-seat"
                        onClick={() => toggleSeat(seat)}
                        aria-label={`Remove seat ${seat}`}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {selectedSeats.length > 0 && (
              <div className="hold-timer">
                <Clock3 size={13} />
                Seats held locally for
                <strong>{formattedTimer}</strong>
              </div>
            )}

            {/* TOTAL AND BUY */}

            <div className="booking-bottom">
              <div className="booking-total">
                <span>Total Amount</span>
                <strong>₹{grandTotal}</strong>
                {selectedSeats.length > 0 && (
                  <small>
                    ₹{total} + ₹{convenienceFee} convenience fee
                  </small>
                )}
              </div>

              <button
                className="buy-ticket-button"
                onClick={handleBooking}
                disabled={selectedSeats.length === 0}
              >
                Buy Tickets <ChevronRight size={17} />
              </button>
            </div>
          </section>

          {/* RIGHT SEAT MAP */}

          <section className="seat-map-section">
            <div className="seat-map-top">
              <span className="theatre-label">CINEMA HALL 01</span>
              <span className="theatre-status">
                <span /> Available for booking
              </span>
            </div>

            <div className="screen-area">
              <div className="screen-curve" />
              <span>SCREEN</span>
              <small>ALL EYES THIS WAY</small>
            </div>

            <div className="seat-layout">
              {rows.map((row) => (
                <div className="seat-row" key={row}>
                  <span className="row-label">{row}</span>

                  <div className="seat-group">
                    {Array.from({ length: seatsPerRow }, (_, index) =>
                      renderSeat(row, index + 1)
                    )}
                  </div>

                  <span className="row-label">{row}</span>
                </div>
              ))}
            </div>

            <div className="seat-map-divider" />

            <div className="seat-legend">
              <div>
                <span className="legend-seat selected-legend" />
                Selected
              </div>

              <div>
                <span className="legend-seat available-legend" />
                Available
              </div>

              <div>
                <span className="legend-seat booked-legend" />
                Booked
              </div>
            </div>

            <div className="seat-map-footer">
              <span>₹150 - ₹220 per seat</span>
              <span>Maximum 8 seats</span>
            </div>
          </section>
        </div>
      </section>

      {/* CHECKOUT MODAL */}

      {showCheckout && (
        <div className="booking-modal-overlay">
          <div className="booking-modal">
            <button
              className="modal-close"
              onClick={() => setShowCheckout(false)}
              aria-label="Close"
            >
              <X size={19} />
            </button>

            <div className="modal-icon">
              <Ticket size={24} />
            </div>

            <h2>Confirm Your Booking</h2>
            <p className="modal-description">
              Review your movie ticket details before confirming.
            </p>

            <div className="modal-summary">
              <div>
                <span>Movie</span>
                <strong>{activeMovie.title}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>
                  {dates[selectedDate].day} {dates[selectedDate].number}
                </strong>
              </div>

              <div>
                <span>Show Time</span>
                <strong>{selectedTime}</strong>
              </div>

              <div>
                <span>Seats</span>
                <strong>{sortedSeats.join(", ")}</strong>
              </div>

              <div className="modal-total">
                <span>Total Payable</span>
                <strong>₹{grandTotal}</strong>
              </div>
            </div>

            <button className="confirm-booking-button" onClick={confirmBooking}>
              Confirm Booking <Check size={17} />
            </button>

            <p className="demo-note">
              Demo confirmation only · No real payment will be processed
            </p>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}

      {bookingSuccess && (
        <div className="booking-modal-overlay">
          <div className="booking-modal success-modal">
            <button
              className="modal-close"
              onClick={closeSuccess}
              aria-label="Close"
            >
              <X size={19} />
            </button>

            <div className="success-check">
              <Check size={30} />
            </div>

            <h2>Booking Confirmed!</h2>
            <p className="modal-description">
              Your demo ticket has been successfully generated.
            </p>

            <div className="success-booking-id">
              <span>BOOKING ID</span>
              <strong>{bookingId}</strong>
            </div>

            <div className="success-ticket-info">
              <strong>{activeMovie.title}</strong>
              <span>{selectedTime}</span>
              <span>{sortedSeats.join(", ")}</span>
              <strong>₹{grandTotal}</strong>
            </div>

            <button className="confirm-booking-button" onClick={closeSuccess}>
              Done
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

const FilmIcon = () => (
  <div className="poster-film-icon">
    <Ticket size={35} />
  </div>
);

export default SeatBooking;
