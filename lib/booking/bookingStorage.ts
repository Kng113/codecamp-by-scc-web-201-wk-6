import { Booking, BookingStore } from "./bookingTypes";

const STORAGE_KEY = "cc_booking_store_v0";

function safeParse(raw: string | null): BookingStore {
  if (!raw) return { bookings: [] };
  try {
    const parsed = JSON.parse(raw) as BookingStore;
    if (!parsed.bookings) return { bookings: [] };
    return parsed;
  } catch {
    return { bookings: [] };
  }
}

export function loadBookingStore(): BookingStore {
  if (typeof window === "undefined") return { bookings: [] };
  return safeParse(window.localStorage.getItem(STORAGE_KEY));
}

export function saveBookingStore(store: BookingStore) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function addBooking(newBooking: Booking) {
  const store = loadBookingStore();
  store.bookings.unshift(newBooking);
  saveBookingStore(store);
}

export function removeBooking(bookingId: string) {
  const store = loadBookingStore();
  store.bookings = store.bookings.filter((b) => b.id !== bookingId);
  saveBookingStore(store);
}
