const TOKEN_KEY = "token";
const BOOKING_IDS_KEY = "bookingIds";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function saveToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function getBookingIds(): number[] {
  return JSON.parse(localStorage.getItem(BOOKING_IDS_KEY) || "[]");
}

export function saveBookingId(id: number) {
  const ids = getBookingIds();
  const uniqueIds = [...new Set([...ids, id])];
  localStorage.setItem(BOOKING_IDS_KEY, JSON.stringify(uniqueIds));
}