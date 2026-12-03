import React, { useState } from "react";

// Seat Grid Component
interface SeatGridProps {
  selectedSeats: string[];
  bookedSeats: string[];
  onSeatClick: (seat: string) => void;
}

function SeatGrid({
  selectedSeats,
  bookedSeats,
  onSeatClick
}: SeatGridProps) {
  const rows = ["A", "B", "C", "D"];
  const columns = [1, 2, 3, 4, 5, 6];

  return (
    <div style={styles.seatSection}>
      <h2 style={styles.sectionTitle}>🎟️ Select Your Seats</h2>

      <div style={styles.screen}>
        <span>BIG SCREEN</span>
      </div>

      {rows.map((row) => (
        <div key={row} style={styles.seatRow}>
          <b style={styles.rowLabel}>{row}</b>

          {columns.map((col) => {
            const seat = `${row}${col}`;
            const isSelected = selectedSeats.includes(seat);
            const isBooked = bookedSeats.includes(seat);

            return (
              <button
                key={seat}
                disabled={isBooked}
                onClick={() => onSeatClick(seat)}
                style={{
                  ...styles.seat,
                  background: isBooked
                    ? "#64748b"
                    : isSelected
                      ? "#a855f7"
                      : "#1e293b",
                  border: isSelected
                    ? "2px solid #e9d5ff"
                    : "1px solid #475569",
                  color: "white",
                  cursor: isBooked ? "not-allowed" : "pointer",
                  opacity: isBooked ? 0.45 : 1
                }}
              >
                {isBooked ? "×" : seat}
              </button>
            );
          })}
        </div>
      ))}

      <div style={styles.legend}>
        <span>🟦 Available</span>
        <span>🟪 Selected</span>
        <span>⬛ Booked</span>
      </div>
    </div>
  );
}

// Checkout Summary Component
interface CheckoutProps {
  selectedSeats: string[];
  onClear: () => void;
  onConfirm: () => void;
}

function CheckoutSummary({
  selectedSeats,
  onClear,
  onConfirm
}: CheckoutProps) {
  const price = 200;
  const total = selectedSeats.length * price;

  return (
    <div style={styles.checkout}>
      <div style={{ fontSize: "35px" }}>🎬</div>

      <h2 style={styles.sectionTitle}>Booking Summary</h2>

      <p style={styles.muted}>Movie: The Grand Adventure</p>
      <p style={styles.muted}>Cinema: CineBook Multiplex</p>
      <p style={styles.muted}>Show Time: 06:30 PM</p>

      <hr style={styles.divider} />

      <h3>Selected Seats</h3>

      <div style={styles.selectedBox}>
        {selectedSeats.length > 0
          ? selectedSeats.join(", ")
          : "No seats selected"}
      </div>

      <div style={styles.priceRow}>
        <span>Price per seat</span>
        <b>₹{price}</b>
      </div>

      <div style={styles.priceRow}>
        <span>Number of seats</span>
        <b>{selectedSeats.length}</b>
      </div>

      <hr style={styles.divider} />

      <div style={styles.totalRow}>
        <span>Total Amount</span>
        <strong>₹{total}</strong>
      </div>

      <button
        onClick={onClear}
        style={styles.clearButton}
      >
        ↺ Clear Seats
      </button>

      <button
        onClick={onConfirm}
        disabled={selectedSeats.length === 0}
        style={{
          ...styles.confirmButton,
          opacity: selectedSeats.length === 0 ? 0.5 : 1
        }}
      >
        ✓ Confirm Booking
      </button>
    </div>
  );
}

// Parent Component
export function Mod09_StudentWorkspace() {
  const [selectedSeats, setSelectedSeats] = useState<string[]>(["A1"]);

  const [bookedSeats, setBookedSeats] = useState<string[]>([
    "B3", "C5"
  ]);

  const [message, setMessage] = useState("");

  // Toggle seat selection
  const handleSeatClick = (seat: string) => {
    setMessage("");

    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((item) => item !== seat)
        : [...prev, seat]
    );
  };

  // Clear all selected seats
  const handleClear = () => {
    setSelectedSeats([]);
    setMessage("All selected seats have been cleared!");
  };

  // Confirm booking
  const handleConfirm = () => {
    if (selectedSeats.length === 0) return;

    setBookedSeats((prev) => [...prev, ...selectedSeats]);

    setMessage(
      `🎉 Booking successful! ${selectedSeats.join(", ")} confirmed.`
    );

    setSelectedSeats([]);
  };

  return (
    <div style={styles.app}>

      <header style={styles.header}>
        <div style={{ fontSize: "38px" }}>🎬</div>
        <h1 style={styles.heading}>CINEBOOK</h1>
        <p style={styles.tagline}>
          YOUR SEAT. YOUR MOVIE. YOUR EXPERIENCE.
        </p>
      </header>

      <div style={styles.movieBanner}>
        <div>
          <span style={styles.tag}>NOW SHOWING</span>
          <h2>The Grand Adventure</h2>
          <p>⭐ 4.8/5 &nbsp; | &nbsp; Adventure • Drama</p>
          <p>📍 CineBook Multiplex</p>
        </div>
        <div style={{ fontSize: "65px" }}>🍿</div>
      </div>

      <div style={styles.mainContent}>

        {/* Sibling A */}
        <SeatGrid
          selectedSeats={selectedSeats}
          bookedSeats={bookedSeats}
          onSeatClick={handleSeatClick}
        />

        {/* Sibling B */}
        <CheckoutSummary
          selectedSeats={selectedSeats}
          onClear={handleClear}
          onConfirm={handleConfirm}
        />

      </div>

      {message && (
        <div style={styles.message}>
          {message}
        </div>
      )}

      <footer style={styles.footer}>
        <p>✨ Powered by React • useState • Props • Lifting State Up</p>
        <p>© 2026 CineBook Movie Experience</p>
      </footer>

    </div>
  );
}

// Styling
const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: "100vh",
    padding: "25px 15px",
    background: "linear-gradient(135deg,#080b18,#17112e,#25113e)",
    color: "white",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box"
  },

  header: {
    textAlign: "center",
    marginBottom: "25px"
  },

  heading: {
    fontSize: "34px",
    letterSpacing: "7px",
    color: "#d8b4fe",
    margin: "5px"
  },

  tagline: {
    color: "#a78bfa",
    fontSize: "11px",
    letterSpacing: "3px"
  },

  movieBanner: {
    maxWidth: "950px",
    margin: "auto",
    padding: "22px",
    borderRadius: "16px",
    background: "linear-gradient(110deg,#4c1d95,#312e81)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    boxSizing: "border-box"
  },

  tag: {
    color: "#fde68a",
    fontSize: "11px",
    fontWeight: "bold",
    letterSpacing: "2px"
  },

  mainContent: {
    maxWidth: "950px",
    margin: "25px auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
    gap: "22px",
    alignItems: "start"
  },

  seatSection: {
    background: "#151b2e",
    border: "1px solid #37305a",
    padding: "22px 12px",
    borderRadius: "16px",
    textAlign: "center"
  },

  sectionTitle: {
    color: "#e9d5ff",
    fontSize: "21px"
  },

  screen: {
    maxWidth: "280px",
    margin: "30px auto",
    padding: "12px",
    background: "linear-gradient(90deg,#a78bfa,#f5d0fe,#a78bfa)",
    color: "#1e1b4b",
    borderRadius: "50% 50% 8px 8px",
    boxShadow: "0 8px 25px #a855f766",
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "4px"
  },

  seatRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "7px",
    margin: "12px 0"
  },

  rowLabel: {
    color: "#c4b5fd",
    width: "15px"
  },

  seat: {
    width: "39px",
    height: "37px",
    borderRadius: "9px 9px 5px 5px",
    fontSize: "11px",
    fontWeight: "bold"
  },

  legend: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "28px",
    fontSize: "11px",
    color: "#cbd5e1"
  },

  checkout: {
    background: "#151b2e",
    border: "1px solid #37305a",
    borderRadius: "16px",
    padding: "25px",
    boxSizing: "border-box"
  },

  muted: {
    color: "#94a3b8",
    fontSize: "13px"
  },

  divider: {
    border: "none",
    borderTop: "1px solid #37305a",
    margin: "20px 0"
  },

  selectedBox: {
    background: "#292044",
    color: "#e9d5ff",
    padding: "14px",
    borderRadius: "9px",
    minHeight: "20px",
    fontWeight: "bold"
  },

  priceRow: {
    display: "flex",
    justifyContent: "space-between",
    margin: "16px 0",
    color: "#cbd5e1",
    fontSize: "14px"
  },

  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "17px",
    color: "#f5d0fe",
    margin: "20px 0"
  },

  clearButton: {
    width: "100%",
    padding: "13px",
    marginTop: "12px",
    background: "#334155",
    color: "white",
    border: "none",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  confirmButton: {
    width: "100%",
    padding: "14px",
    marginTop: "12px",
    background: "linear-gradient(90deg,#9333ea,#c026d3)",
    color: "white",
    border: "none",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  message: {
    maxWidth: "900px",
    margin: "15px auto",
    padding: "16px",
    background: "#312e81",
    color: "#e9d5ff",
    borderRadius: "10px",
    textAlign: "center"
  },

  footer: {
    textAlign: "center",
    color: "#a78bfa",
    fontSize: "12px",
    marginTop: "35px"
  }
};

export default Mod09_StudentWorkspace;