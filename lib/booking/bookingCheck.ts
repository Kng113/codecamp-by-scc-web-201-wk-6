// const STORAGE_KEY = "cc_booking_store_v0";

export function isSlotBooked(
    bookings: Array<{ venueId: string; courtId: string; slotTime: string }>,
    venueId: string,
    courtId: string,
    slotTime: string
): boolean {
  if (typeof window === "undefined") return false;

//   const storeRaw = window.localStorage.getItem("cc_booking_store_v0");
  if (!bookings) return false;

  // try {
    return bookings.some(
      (b) => b.venueId === venueId && b.courtId === courtId && b.slotTime === slotTime
    );
    // return bookings.some((b) => b.courtId === courtId && b.slotTime === slotTime);
  // } catch {
  //   return false;
  // }
}
export function validateBookingAttempt(
    bookings: Array<{ venueId: string; courtId: string; slotTime: string }>,
    venueId: string,
    courtId: string,
    slotTime: string
): { valid: boolean; message?: string } {
  if (!courtId) {
    return { valid: false, message: "Select a court first." };
  }

  if (isSlotBooked(bookings, venueId, courtId, slotTime)) {
    return { valid: false, message: "That slot is already booked." };
  }

  return { valid: true };
  // return { ok: boolean, error?: string }
} 