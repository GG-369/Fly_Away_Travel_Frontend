import { useEffect, useState } from "react";
import api from "../api";
import type { Booking, BookingWithFlight, Flight } from "../types";
import { getBookingIds } from "../utils/storage";
import { getErrorMessage } from "../utils/errors";

interface BookingsPageProps {
  onError: (message: string) => void;
}

function BookingsPage({ onError }: BookingsPageProps) {
  const [bookings, setBookings] = useState<BookingWithFlight[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadBookings() {
    try {
      setLoading(true);

      const ids = getBookingIds();

      if (ids.length === 0) {
        setBookings([]);
        return;
      }

      const data = await Promise.all(
        ids.map(async (id) => {
          const bookingResponse = await api.get<Booking>(`/flights/book/${id}`);

          const flightResponse = await api.get<Flight>(
            `/flights/${bookingResponse.data.flightId}`
          );

          return {
            ...bookingResponse.data,
            airlineName: flightResponse.data.airlineName,
          };
        })
      );

      setBookings(data);
    } catch (error) {
      onError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-xl font-bold">Mis reservas</h2>

      {loading && <p className="text-slate-600">Cargando reservas...</p>}

      {!loading && bookings.length === 0 && (
        <p className="rounded-lg bg-slate-100 p-4 text-slate-600">
          Todavía no tienes reservas guardadas.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {bookings.map((booking) => (
          <article key={booking.id} className="rounded-lg border p-4">
            <p className="font-bold">Reserva #{booking.id}</p>
            <p>Vuelo: {booking.flightNumber}</p>
            <p>Aerolínea: {booking.airlineName}</p>
            <p>
              Salida: {new Date(booking.estDepartureTime).toLocaleString()}
            </p>
            <p>
              Cliente: {booking.customerFirstName} {booking.customerLastName}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BookingsPage;