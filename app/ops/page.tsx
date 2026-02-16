"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase/firestore";

type Venue = {
  id: string;
  name: string;
  slotTimes: string[];
  courts: { id: string; name: string }[];
};

type Booking = {
  id: string;
  venueId: string;
  courtId: string;
  slotTime: string;
  customerName: string;
  customerPhone: string;
};

export default function OpsPage() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [selectedVenueId, setSelectedVenueId] = useState<string>("");
  const [selectedCourtId, setSelectedCourtId] = useState<string>("");
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load venues
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "venues"), (snap) => {
      const next = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Venue, "id">),
      }));
      setVenues(next);

      if (!selectedVenueId && next.length > 0) {
        setSelectedVenueId(next[0].id);
      }
    });

    return () => unsub();
  }, []);

  // Update selected court when venue changes
  useEffect(() => {
    const venue = venues.find((v) => v.id === selectedVenueId);
    if (venue?.courts?.length) {
      setSelectedCourtId(venue.courts[0].id);
    }
  }, [selectedVenueId, venues]);

  // Subscribe to bookings for venue + court
  useEffect(() => {
    if (!selectedVenueId || !selectedCourtId) return;

    const q = query(
      collection(db, "bookings"),
      where("venueId", "==", selectedVenueId),
      where("courtId", "==", selectedCourtId)
    );

    const unsub = onSnapshot(q, (snap) => {
      const next = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Booking, "id">),
      }));
      setBookings(next);
    });

    return () => unsub();
  }, [selectedVenueId, selectedCourtId]);

  const venue = venues.find((v) => v.id === selectedVenueId);

  const bookingMap = useMemo(() => {
    const map = new Map<string, Booking>();
    for (const b of bookings) {
      map.set(b.slotTime, b);
    }
    return map;
  }, [bookings]);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Operations Dashboard
      </h1>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <select
          value={selectedVenueId}
          onChange={(e) => setSelectedVenueId(e.target.value)}
          className="border rounded px-3 py-2"
        >
          {venues.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>

        <select
          value={selectedCourtId}
          onChange={(e) => setSelectedCourtId(e.target.value)}
          className="border rounded px-3 py-2"
        >
          {venue?.courts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Schedule Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {venue?.slotTimes.map((slotTime) => {
          const booking = bookingMap.get(slotTime);
          const isBooked = Boolean(booking);

          return (
            <div
              key={slotTime}
              className={`rounded border p-4 ${
                isBooked
                  ? "border-red-300 bg-red-50"
                  : "border-green-300 bg-green-50"
              }`}
            >
              <div className="font-semibold">{slotTime}</div>

              {isBooked ? (
                <div className="mt-2 text-sm">
                  <div className="font-medium text-red-700">
                    Booked
                  </div>
                  <div>{booking?.customerName}</div>
                  <div className="opacity-70">
                    {booking?.customerPhone}
                  </div>
                </div>
              ) : (
                <div className="mt-2 text-sm text-green-700">
                  Available
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}