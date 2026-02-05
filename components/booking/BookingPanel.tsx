"use client";

import { useEffect, useMemo, useState } from "react";
import { Venue } from "@/lib/venues/venueTypes";
import { Booking } from "@/lib/booking/bookingTypes";
import {
  addBooking,
  loadBookingStore,
  removeBooking,
} from "@/lib/booking/bookingStorage";
import { isSlotBooked, validateBookingAttempt } from "@/lib/booking/bookingCheck";

function makeId() {
  return Math.random().toString(16).slice(2);
}

export function BookingPanel({ venue }: { venue: Venue }) {
  const [bookings, setBookings] = useState<Booking[]>(
  //   () => {
  //   const store = loadBookingStore();
  //   return store.bookings;
  // });
    []);
  const [selectedCourtId, setSelectedCourtId] = useState(venue.courts[0]?.id ?? "");
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    const store = loadBookingStore();
    setBookings(store.bookings);
  }, []);
    const venueBookings = useMemo(() => {
    return bookings.filter((b) => b.venueId === venue.id);
  }, [bookings, venue.id]);
  
  // const courtId = selectedCourtId;
  // const venueId = venue.id;
  // const [slots, setSlots] = useState<Slot[]>([])
  // const [loading, setLoading] = useState(true)
  // //const [error, setError] = useState<string | null>(null)

  // useEffect(() => {
  //   async function loadAvailability() {
  //     try {
  //       setLoading(true)

  //       const res = await fetch(
  //         `/api/availability?venueId=${venue.id}&courtId=${selectedCourtId}`
  //       )

  //       if (!res.ok) {
  //         throw new Error('Failed to load availability')
  //       }

  //       const data = await res.json()
  //       setSlots(data.slots)
  //     } catch (err) {
  //       setError('Could not load availability')
  //     } finally {
  //       setLoading(false)
  //     }
  //   }

  //   loadAvailability()
  // }, [venue, selectedCourtId])

  // if (loading) {
  //   return <p className="text-sm text-black/60">Loading slots…</p>
  // }

  // if (error) {
  //   return <p className="text-sm text-red-600">{error}</p>
  // }

  // function isBooked(courtId: string, slotTime: string) {
  //   return venueBookings.some((b) => b.courtId === courtId && b.slotTime === slotTime);
  // }

  function handleBook(slotTime: string) {
    setError(null);

    if (!selectedCourtId) {
      setError("Select a court first.");
      return;
    }
    // if (isBooked(selectedCourtId, slotTime)) {
    //   setError("That slot is already booked.");
    //   return;
    // }
    // if (isSlotBooked(bookings,venue.id,selectedCourtId, slotTime)) {
    //   setError("That slot is already booked.");
    //   return;
    // }
    const validation = validateBookingAttempt(
      venueBookings.map((b) => ({
        venueId: b.venueId,
        courtId: b.courtId,
        slotTime: b.slotTime,
      })),
      venue.id,
      selectedCourtId,
      slotTime
    );
    if (!validation.valid) {
      setError(validation.message || "Invalid booking attempt.");
      return;
    }

    const newBooking: Booking = {
      id: makeId(),
      venueId: venue.id,
      courtId: selectedCourtId,
      slotTime,
      createdAtISO: new Date().toISOString(),
    };

    addBooking(newBooking);

    // reload from storage (simple and reliable for now)
    const store = loadBookingStore();
    setBookings(store.bookings);
  }

  function handleCancel(slotTime: string) {
    setError(null);

    const existing = venueBookings.find(
      (b) => b.courtId === selectedCourtId && b.slotTime === slotTime
    );

    if (!existing) return;

    removeBooking(existing.id);

    const store = loadBookingStore();
    setBookings(store.bookings);
  }

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm font-semibold">Court</label>
        <select
          className="rounded border px-2 py-1"
          value={selectedCourtId}
          onChange={(e) => setSelectedCourtId(e.target.value)}
        >
          {venue.courts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <div className="text-sm opacity-70">
          Slots: {venue.slotTimes.length}
        </div>
      </div>

      {error ? (
        <div className="mt-3 rounded border border-red-300 bg-red-50 p-2 text-sm">
          {error}
        </div>
      ) : null}

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {venue.slotTimes.map((slotTime) => {
          // const booked = isBooked(selectedCourtId, slotTime);
          const booked = isSlotBooked(
            venueBookings.map((b) => ({
              venueId: b.venueId,
              courtId: b.courtId,
              slotTime: b.slotTime,
            })),
            venue.id,
            selectedCourtId,
            slotTime
          );
          return (
            <div key={slotTime} className="rounded border p-2">
              <div className="text-sm font-semibold">{slotTime}</div>
              <div className="mt-2">
                {booked ? (
                  <button
                    className="w-full rounded border px-2 py-1 text-sm"
                    onClick={() => handleCancel(slotTime)}
                  >
                    Cancel
                  </button>
                ) : (
                  <button
                    className="w-full rounded bg-black px-2 py-1 text-sm text-white"
                    onClick={() => handleBook(slotTime)}
                  >
                    Book
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold">Current bookings (this venue)</h3>
        <ul className="mt-2 space-y-1 text-sm opacity-80">
          {venueBookings.length === 0 ? (
            <li>No bookings yet.</li>
          ) : (
            venueBookings.slice(0, 8).map((b) => (
              <li key={b.id}>
                {b.slotTime} • {b.courtId}
              </li>
            ))
          )}
        </ul>
      </div>
      {/* <div className="space-y-2">
      {slots.map(slot => (
        <button
          key={slot.slotTime}
          disabled={slot.isBooked}
          className={`w-full rounded border px-3 py-2 text-sm text-left
            ${
              slot.isBooked
                ? 'cursor-not-allowed bg-black/5 text-black/40'
                : 'hover:bg-black/5'
            }`}
        >
          {slot.slotTime}
          {slot.isBooked && ' • Booked'}
        </button>
        ))}
      </div> */}
    </div>
  );
}

// import { Venue } from "@/lib/venues/venueTypes";

// export function BookingPanel({ venue }: { venue: Venue }) {
//   return (
//     <div className="mt-4 rounded border p-3 text-sm opacity-80">
//       <div className="font-semibold">BookingPanel (placeholder)</div>
//       <p className="mt-2">
//         Venue: <span className="font-mono">{venue.id}</span>
//       </p>
//       <p className="mt-2">
//         TODO: Replace this file during Lab Step 10 with the full client booking
//         UI (useState/useEffect/localStorage).
//       </p>
//     </div>
//   );
// }