export type Booking = {
  id: string;
  venueId: string;
  courtId: string;
  slotTime: string; // "18:00"
  createdAtISO: string;
};

export type BookingStore = {
  bookings: Booking[];
};
