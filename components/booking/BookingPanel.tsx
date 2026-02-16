"use client";

import { useEffect, useMemo, useState } from "react";
import { Venue } from "@/lib/venues/venueTypes";
import { db } from "@/lib/firebase/firestore";
import {
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { getOrCreateClientId } from "@/lib/booking/clientId";

type FirestoreBooking = {
  id: string;
  venueId: string;
  courtId: string;
  slotTime: string;
  customerName: string;
  customerPhone: string;
  clientId: string;
};

function toBookingId(venueId: string, courtId: string, slotTime: string) {
  const safeTime = slotTime.replace(":", "-");
  return `${venueId}__${courtId}__${safeTime}`;
}

export function BookingPanel({ venue }: { venue: Venue }) {
  const [selectedCourtId, setSelectedCourtId] = useState(venue.courts[0]?.id ?? "");
  const [bookings, setBookings] = useState<FirestoreBooking[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busySlotTime, setBusySlotTime] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [clientId, setClientId] = useState<string>("");

  useEffect(() => {
    const id = getOrCreateClientId();
    setClientId(id);
  }, []);


  // console.log(process.env.NEXT_PUBLIC_FIREBASE_API_KEY);

  // Realtime listener: bookings for (venueId + selectedCourtId)
  useEffect(() => {
    if (!selectedCourtId) return;

    const q = query(
      collection(db, "bookings"),
      where("venueId", "==", venue.id),
      where("courtId", "==", selectedCourtId)
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const next = snap.docs.map((d) => {
          const data = d.data() as any;
          return {
            id: d.id,
            venueId: data.venueId,
            courtId: data.courtId,
            slotTime: data.slotTime,
            customerName: data.customerName,
            customerPhone: data.customerPhone,
            clientId: data.clientId,
          } as FirestoreBooking;
        });
        setBookings(next);
      },
      () => {
        setError("Failed to listen to bookings. Check Firestore rules.");
      }
    );

    return () => unsub();
  }, [venue.id, selectedCourtId]);

  const bookedSlots = useMemo(() => {
    const set = new Set<string>();
    for (const b of bookings) set.add(b.slotTime);
    return set;
  }, [bookings]);

  async function book(slotTime: string) {
    setError(null);

    if (!clientId) {
    setError("Client not ready. Refresh the page.");
    return;
    }

    if (!customerName.trim() || !customerPhone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    
    setBusySlotTime(slotTime);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          venueId: venue.id,
          courtId: selectedCourtId,
          slotTime,
          customerName,
          customerPhone,
          clientId,
        }),
      });

      if (res.status === 409) {
        setError("That slot is already booked.");
        return;
      }

      if (!res.ok) {
        setError("Booking failed. Try again.");
        return;
      }
      setCustomerName("");
      setCustomerPhone("");
    } 
    finally {
      setBusySlotTime(null);
    }
  }

  async function cancel(slotTime: string) {
    setError(null);
    setBusySlotTime(slotTime);

    try {
      const bookingId = toBookingId(venue.id, selectedCourtId, slotTime);
      const res = await fetch(`/api/bookings/${bookingId}`, { method: "DELETE" });

      if (!res.ok) {
        setError("Cancel failed. Try again.");
        return;
      }
    } finally {
      setBusySlotTime(null);
    }
  }

  return (
    <div className="mt-4">
      <section className="mb-4 flex flex-col gap-2">
        <input
        type="text"
        placeholder="Enter your name..."
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className="border rounded px-2 py-1 w-full"
        />

        <input
        type="tel"
        placeholder="Enter your phone number..."
        value={customerPhone}
        onChange={(e) => setCustomerPhone(e.target.value)}
        className="border rounded px-2 py-1 w-full"
        />
      </section>

      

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
          Live updates: on
        </div>
      </div>

      {error ? (
        <div className="mt-3 rounded border border-red-300 bg-red-50 p-2 text-sm">
          {error}
        </div>
      ) : null}

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {venue.slotTimes.map((slotTime) => {
          const isBooked = bookedSlots.has(slotTime);
          const isBusy = busySlotTime === slotTime;

          return (
            <div key={slotTime} className="rounded border p-2">
              <div className="text-sm font-semibold">{slotTime}</div>

              <div className="mt-2">
                {isBooked ? (
                  <button
                    className="w-full rounded border px-2 py-1 text-sm"
                    disabled={isBusy}
                    onClick={() => cancel(slotTime)}
                  >
                    {isBusy ? "Cancelling..." : "Cancel"}
                  </button>
                ) : (
                  <button
                    className="w-full rounded bg-black px-2 py-1 text-sm text-white"
                    disabled={isBusy}
                    onClick={() => book(slotTime)}
                  >
                    {isBusy ? "Booking..." : "Book"}
                  </button>
                )}
              </div>

              <div className="mt-2 text-xs opacity-70">
                {isBooked ? "Booked" : "Available"}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold">Bookings (this court)</h3>
        <ul className="mt-2 space-y-1 text-sm opacity-80">
          {bookings.length === 0 ? (
            <li>No bookings yet.</li>
          ) : (
            bookings
              .slice(0, 8)
              .sort((a, b) => a.slotTime.localeCompare(b.slotTime))
              .map((b) => <li key={b.id}>{b.slotTime}</li>)
          )}
        </ul>
      </div>
    </div>
  );
}