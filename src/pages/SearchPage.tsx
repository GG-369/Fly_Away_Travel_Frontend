import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import api from "../api";
import type {
  Booking,
  Flight,
  FlightSearchResponse,
  NewIdResponse,
  SearchForm,
} from "../types";
import { getErrorMessage } from "../utils/errors";
import { saveBookingId } from "../utils/storage";
import Button from "../components/ui/Button";
import TextInput from "../components/ui/TextInput";

interface SearchPageProps {
  isAuthenticated: boolean;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
  goToLogin: () => void;
}

function toIsoDate(value: string) {
  return value ? new Date(value).toISOString() : undefined;
}

function SearchPage({
  isAuthenticated,
  onSuccess,
  onError,
  goToLogin,
}: SearchPageProps) {
  const [form, setForm] = useState<SearchForm>({
    flightNumber: "",
    airlineName: "",
    departureFrom: "",
    departureTo: "",
  });

  const [flights, setFlights] = useState<Flight[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadFlights(clearBooking = false) {
    try {
      setLoading(true);

      if (clearBooking) {
        setSelectedBooking(null);
      }

      const response = await api.get<FlightSearchResponse>("/flights/search", {
        params: {
          flightNumber: form.flightNumber || undefined,
          airlineName: form.airlineName || undefined,
          estDepartureTimeFrom: toIsoDate(form.departureFrom),
          estDepartureTimeTo: toIsoDate(form.departureTo),
        },
      });

      setFlights(response.data.items);
    } catch (error) {
      onError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  async function searchFlights(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await loadFlights(true);
  }

  async function bookFlight(flightId: number) {
    if (!isAuthenticated) {
      onError("Debes iniciar sesión para reservar un vuelo");
      goToLogin();
      return;
    }

    try {
      setLoading(true);

      const response = await api.post<NewIdResponse>("/flights/book", {
        flightId,
      });

      saveBookingId(response.data.id);

      const detailResponse = await api.get<Booking>(
        `/flights/book/${response.data.id}`
      );

      setSelectedBooking(detailResponse.data);
      onSuccess(`Reserva creada con ID ${response.data.id}`);
      await loadFlights(false);
    } catch (error) {
      onError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFlights(false);
  }, []);

  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-xl font-bold">Buscar vuelos</h2>

      <form onSubmit={searchFlights} className="mb-6 grid gap-3 md:grid-cols-5">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Número de vuelo</span>
          <TextInput
            placeholder="LA101"
            value={form.flightNumber}
            onChange={(event) =>
              setForm({ ...form, flightNumber: event.target.value })
            }
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium">Aerolínea</span>
          <TextInput
            placeholder="LATAM"
            value={form.airlineName}
            onChange={(event) =>
              setForm({ ...form, airlineName: event.target.value })
            }
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium">Salida desde</span>
          <TextInput
            type="datetime-local"
            value={form.departureFrom}
            onChange={(event) =>
              setForm({ ...form, departureFrom: event.target.value })
            }
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium">Salida hasta</span>
          <TextInput
            type="datetime-local"
            value={form.departureTo}
            onChange={(event) =>
              setForm({ ...form, departureTo: event.target.value })
            }
          />
        </label>

        <div className="flex items-end">
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Buscando..." : "Buscar"}
          </Button>
        </div>
      </form>

      {flights.length === 0 ? (
        <p className="rounded-lg bg-slate-100 p-4 text-slate-600">
          No se encontraron vuelos.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="p-3">Número</th>
                <th className="p-3">Aerolínea</th>
                <th className="p-3">Salida</th>
                <th className="p-3">Llegada</th>
                <th className="p-3">Asientos</th>
                <th className="p-3">Acción</th>
              </tr>
            </thead>

            <tbody>
              {flights.map((flight) => (
                <tr key={flight.id} className="border-b">
                  <td className="p-3">{flight.flightNumber}</td>
                  <td className="p-3">{flight.airlineName}</td>
                  <td className="p-3">
                    {new Date(flight.estDepartureTime).toLocaleString()}
                  </td>
                  <td className="p-3">
                    {new Date(flight.estArrivalTime).toLocaleString()}
                  </td>
                  <td className="p-3">{flight.availableSeats}</td>
                  <td className="p-3">
                    {isAuthenticated ? (
                      <Button
                        type="button"
                        disabled={loading}
                        onClick={() => bookFlight(flight.id)}
                      >
                        Reservar
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        disabled={loading}
                        onClick={goToLogin}
                        className="bg-slate-700 hover:bg-slate-800"
                      >
                        Login para reservar
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedBooking && (
        <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <h3 className="mb-2 font-bold">Detalle de reserva</h3>
          <p>ID: {selectedBooking.id}</p>
          <p>Vuelo: {selectedBooking.flightNumber}</p>
          <p>
            Cliente: {selectedBooking.customerFirstName}{" "}
            {selectedBooking.customerLastName}
          </p>
          <p>
            Salida:{" "}
            {new Date(selectedBooking.estDepartureTime).toLocaleString()}
          </p>
          <p>
            Llegada: {new Date(selectedBooking.estArrivalTime).toLocaleString()}
          </p>
        </div>
      )}
    </section>
  );
}

export default SearchPage;