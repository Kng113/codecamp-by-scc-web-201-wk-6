"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase/firestore";
import { getOrCreateClientId } from "@/lib/booking/clientId";

type Booking = {
  id: string;
  venueId: string;
  courtId: string;
  slotTime: string;
  clientId: string;
};

type Venue = {
  id: string;
  name: string;
  courts: { id: string; name: string }[];
};

export default function MyBookingsPage() {
  const [clientId, setClientId] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Load clientId
  useEffect(() => {
    const stored = getOrCreateClientId();
    setClientId(stored);
  }, []);

  // Listen to venues
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "venues"), (snap) => {
      const next = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Venue, "id">),
      }));
      setVenues(next);
    });

    return () => unsub();
  }, []);

  // Listen to user's bookings
  useEffect(() => {
    if (!clientId) return;

    const q = query(
      collection(db, "bookings"),
      where("clientId", "==", clientId)
    );

    const unsub = onSnapshot(q, (snap) => {
      const next = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Booking, "id">),
      }));
      setBookings(next);
    });

    return () => unsub();
  }, [clientId]);

  const venueMap = useMemo(() => {
    const map = new Map<string, Venue>();
    for (const v of venues) {
      map.set(v.id, v);
    }
    return map;
  }, [venues]);

  async function cancel(bookingId: string) {
    setBusyId(bookingId);
    try {
      await fetch(`/api/bookings/${bookingId}`, {
        method: "DELETE",
      });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold">My Bookings</h1>

      {bookings.length === 0 ? (
        <p className="mt-4 text-sm opacity-70">
          You have no bookings yet.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {bookings
            .sort((a, b) => a.slotTime.localeCompare(b.slotTime))
            .map((b) => {
              const venue = venueMap.get(b.venueId);
              const court = venue?.courts.find(
                (c) => c.id === b.courtId
              );

              return (
                <div
                  key={b.id}
                  className="rounded border p-3 flex justify-between items-center"
                >
                  <div>
                    <div className="font-semibold">
                      {venue?.name ?? "Unknown venue"}
                    </div>
                    <div className="text-sm opacity-70">
                      {court?.name ?? "Unknown court"} — {b.slotTime}
                    </div>
                  </div>

                  <button
                    onClick={() => cancel(b.id)}
                    disabled={busyId === b.id}
                    className="rounded border px-3 py-1 text-sm"
                  >
                    {busyId === b.id ? "Cancelling..." : "Cancel"}
                  </button>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}





// import { redirect } from 'next/navigation';
// import { Booking } from "@/lib/booking/bookingTypes";
// import MyBookingsClient from '@/components/booking/MyBookingsClient';

// export const metadata = {
//     title: 'My Bookings',
//     description: 'View and manage your bookings',
// };

// async function getBookings() { //userID
//     try {
//         const response = await fetch(`/api/bookings/`); //${userId}
//         // const response = await fetch(`/api/my-bookings/`); --- IGNORE ---
//         // const response = await fetch(`/api/bookings/${userId}`); --- IGNORE ---
//         return response.json();
//         // const response = await fetch(`api/bookings/`, { //${userId}
//         //     method: 'GET',
//         //     // headers: {
//         //     //     'Authorization': `Bearer ${'user-token-here'}`, // Replace with actual auth token logic //${process.env.API_TOKEN}
//         //     // },
//         //     // cache: 'no-store',
//         // });

//         // if (!response.ok) throw new Error('Failed to fetch bookings');
//         // return response.json();
//     } catch (error) {
//         console.error('Error fetching bookings:', error);
//         return [];
//     }
// }

// export default async function MyBookingsPage() {
//     // return <MyBookingsClient />;
//     // Get user ID from session/auth (adjust based on your auth solution)
//     // const userId = 'user-id-here'; // Replace with actual auth logic

//     // if (!userId) {
//     //     redirect('/login');
//     // }

//     // const bookings = await getBookings(userId);
//     const bookings: Booking[] = await getBookings(); // Replace with actual data fetching logic

//     return (
//         <main className="container mx-auto py-8">
//             <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
            
//             {bookings.length === 0 ? (
//                 <p className="text-gray-500">No bookings found.</p>
//             ) : (
//                 <section className="mt-6 rounded border p-4">
//                         <h2 className="font-semibold">Booking lists</h2>
//                         <MyBookingsClient  />
//                 </section>
//             )}
//         </main>
//     );
// }
//                 // <div className="grid gap-4">
//                 //     {bookings.map((booking: Booking) => (
//                 //         <div key={booking.id} className="border rounded-lg p-4">
//                 //             <h2 className="font-semibold">{booking.courtId}</h2>
//                 //             <p className="text-sm text-gray-600">{booking.slotTime}</p>
//                 //         </div>
//                 //     ))}
//                 // </div>