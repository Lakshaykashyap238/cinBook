
import { useState } from "react";
import {
  ArrowLeft,
  Clock,
  CalendarDays,
  MapPin,
  Ticket,
  Minus,
  Plus,
  CheckCircle2,
} from "lucide-react";

import "./SeatBooking.css";

interface Seat {
  id: string;
  row: string;
  number: number;
  status: "available" | "booked";
  category: "Silver" | "Gold" | "Premium";
}

const movie = {
  title: "Avengers: Endgame",
  genre: "Action / Adventure / Sci-Fi",
  duration: "3h 02m",
  rating: "8.4/10",
  language: "Hindi",
  poster:
    "https://image.tmdb.org/t/p/w500/original/original.jpg",
  theater: "PVR Cinemas",
  location: "Shimla, Himachal Pradesh",
};

const showTimes = ["10:30 AM", "01:45 PM", "04:30 PM", "07:15 PM", "10:00 PM"];

const prices = {
  Silver: 150,
  Gold: 220,
  Premium: 300,
};

const bookedSeats = ["A3", "A4", "B6", "C2", "C3", "D7", "E5", "F4", "G8"];

function SeatBooking() {
  const [selectedTime, setSelectedTime] = useState("07:15 PM");
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState("Today");

  const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];

  const getCategory = (row: string): Seat["category"] => {
    if (["A", "B"].includes(row)) return "Premium";
    if (["C", "D", "E"].includes(row)) return "Gold";
    return "Silver";
  };

  const getSeatStatus = (seatId: string) =>
    bookedSeats.includes(seatId) ? "booked" : "available";

  const toggleSeat = (seatId: string) => {
    if (getSeatStatus(seatId) === "booked") return;

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((seat) => seat !== seatId)
        : prev.length < 10
        ? [...prev, seatId]
        : prev
    );
  };

  const getTotal = () =>
    selectedSeats.reduce((total, seat) => {
      const category = getCategory(seat[0]);
      return total + prices[category];
    }, 0);

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    alert(
      `Movie: ${movie.title}\nShow: ${selectedTime}\nSeats: ${selectedSeats.join(
        ", "
      )}\nTotal: ₹${getTotal()}`
    );
  };

  return (
    <div className="seat-booking-page">
      <div className="booking-container">

        <button
          className="back-button"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Movie Information */}
        <section className="movie-info-card">
          <div className="movie-poster">
            <img src={movie.poster} alt={movie.title} />
          </div>

          <div className="movie-information">
            <span className="booking-tag">NOW BOOKING</span>

            <h1>{movie.title}</h1>

            <p>{movie.genre}</p>

            <div className="movie-meta">
              <span><Clock size={15} /> {movie.duration}</span>
              <span>★ {movie.rating}</span>
              <span>{movie.language}</span>
            </div>

            <div className="theater-info">
              <h3>{movie.theater}</h3>
              <span><MapPin size={15} /> {movie.location}</span>
            </div>
          </div>
        </section>

        {/* Date Selection */}
        <section className="booking-section">
          <div className="section-heading">
            <div>
              <span className="step-label">STEP 01</span>
              <h2>Select Date</h2>
            </div>
            <CalendarDays />
          </div>

          <div className="date-options">
            {["Today", "Tomorrow", "Day 3"].map((date) => (
              <button
                key={date}
                className={selectedDate === date ? "active" : ""}
                onClick={() => setSelectedDate(date)}
              >
                {date}
              </button>
            ))}
          </div>
        </section>

        {/* Show Timings */}
        <section className="booking-section">
          <div className="section-heading">
            <div>
              <span className="step-label">STEP 02</span>
              <h2>Select Show Time</h2>
            </div>
            <Clock />
          </div>

          <div className="timing-options">
            {showTimes.map((time) => (
              <button
                key={time}
                className={selectedTime === time ? "active" : ""}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </section>

        {/* Seat Selection */}
        <section className="booking-section seat-section">
          <div className="section-heading">
            <div>
              <span className="step-label">STEP 03</span>
              <h2>Select Your Seats</h2>
              <p>Choose up to 10 seats</p>
            </div>
            <Ticket />
          </div>

          <div className="seat-price-legend">
            <span><i className="legend-available" /> Available</span>
            <span><i className="legend-selected" /> Selected</span>
            <span><i className="legend-booked" /> Booked</span>
          </div>

          <div className="seat-categories">
            <div><b>Premium</b><span>₹300</span></div>
            <div><b>Gold</b><span>₹220</span></div>
            <div><b>Silver</b><span>₹150</span></div>
          </div>

          <div className="screen-area">
            <div className="screen-shape" />
            <span>SCREEN THIS WAY</span>
          </div>

          <div className="seat-layout">
            {rows.map((row) => (
              <div className="seat-row" key={row}>
                <span className="row-label">{row}</span>

                <div className="seat-group">
                  {Array.from({ length: 10 }, (_, index) => {
                    const seatId = `${row}${index + 1}`;
                    const booked = getSeatStatus(seatId) === "booked";
                    const selected = selectedSeats.includes(seatId);

                    return (
                      <button
                        key={seatId}
                        disabled={booked}
                        onClick={() => toggleSeat(seatId)}
                        className={`seat ${
                          booked
                            ? "booked"
                            : selected
                            ? "selected"
                            : "available"
                        }`}
                        title={`${seatId} - ${getCategory(row)}`}
                      >
                        {index + 1}
                      </button>
                    );
                  })}
                </div>

                <span className="row-label">{row}</span>
              </div>
            ))}
          </div>

          <p className="seat-note">
            Maximum 10 seats can be selected per booking.
          </p>
        </section>

        {/* Booking Summary */}
        <section className="booking-summary">
          <div className="summary-details">
            <span>{selectedSeats.length} Seats Selected</span>

            <h3>
              {selectedSeats.length > 0
                ? selectedSeats.join(", ")
                : "No seats selected"}
            </h3>

            <p>{selectedDate} • {selectedTime}</p>
          </div>

          <div className="summary-price">
            <span>Total Amount</span>
            <h2>₹{getTotal()}</h2>
          </div>

          <button
            className="continue-button"
            disabled={selectedSeats.length === 0}
            onClick={handleContinue}
          >
            Continue
            <CheckCircle2 size={19} />
          </button>
        </section>

      </div>
    </div>
  );
}

export default SeatBooking;
