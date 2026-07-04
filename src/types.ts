export type Page = "register" | "login" | "search" | "bookings";

export interface RegisterForm {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface LoginForm {
  email: string;
  password: string;
}

export interface AuthTokenResponse {
  token: string;
}

export interface CurrentUser {
  id: number;
  username: string;
  role: string;
}

export interface NewIdResponse {
  id: number;
}

export interface Flight {
  id: number;
  airlineName: string;
  flightNumber: string;
  estDepartureTime: string;
  estArrivalTime: string;
  availableSeats: number;
}

export interface FlightSearchResponse {
  items: Flight[];
}

export interface SearchForm {
  flightNumber: string;
  airlineName: string;
  departureFrom: string;
  departureTo: string;
}

export interface Booking {
  id: number;
  bookingDate: string;
  flightId: number;
  flightNumber: string;
  customerId: number;
  customerFirstName: string;
  customerLastName: string;
  estDepartureTime: string;
  estArrivalTime: string;
}

export type BookingWithFlight = Booking & {
  airlineName: string;
};