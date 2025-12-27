import { useState } from "react";
import { getAvailability, createReservation } from "../api/reservationApi";
import  type { Table } from "../types/Reservation";
import "../styles/Reservation.css";

const ReservationForm = () => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [tables, setTables] = useState<Table[]>([]);
  const [selectedTable, setSelectedTable] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const checkAvailability = async () => {
    try {
      const data = await getAvailability(date, time, guests);
      setTables(data);
      setMessage("");
      setError(false);
    } catch {
      setMessage("Failed to fetch availability");
      setError(true);
    }
  };

  const submitReservation = async () => {
    try {
      await createReservation({
        date,
        time,
        guests,
        table: selectedTable
      });
      setMessage("Reservation booked successfully ");
      setError(false);
      setTables([]);
      setSelectedTable("");
    } catch (err: any) {
      if (err.response?.status === 409) {
        setMessage("Table already booked ");
      } else {
        setMessage("Error creating reservation ");
      }
      setError(true);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Restaurant Reservation</h2>

        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
        />

        <input
          type="number"
          min={1}
          value={guests}
          onChange={e => setGuests(Number(e.target.value))}
          placeholder="Number of Guests"
        />

        <button className="primary-btn" onClick={checkAvailability}>
          Check Availability
        </button>

        {tables.length > 0 && (
          <>
            <select
              value={selectedTable}
              onChange={e => setSelectedTable(e.target.value)}
            >
              <option value="">Select a Table</option>
              {tables.map(t => (
                <option key={t.name} value={t.name}>
                  {t.name} (Seats {t.capacity})
                </option>
              ))}
            </select>

            <button
              className="secondary-btn"
              onClick={submitReservation}
              disabled={!selectedTable}
            >
              Book Table
            </button>
          </>
        )}

        {message && (
          <p className={`message ${error ? "error" : "success"}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default ReservationForm;
