'use client';

import { useEffect, useState } from 'react';

interface Booking {
    id: string;
    date: string;
    time: string;
    service: string;
    status: string;
}

export default function MyBookingsClient() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await fetch('/api/my-bookings');
                if (!response.ok) throw new Error('Failed to fetch bookings');
                const data = await response.json();
                setBookings(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="my-bookings">
            <h1>My Bookings</h1>
            {bookings.length === 0 ? (
                <p>No bookings found</p>
            ) : (
                <ul>
                    {bookings.map((booking) => (
                        <li key={booking.id}>
                            <p>{booking.service}</p>
                            <p>{booking.date} at {booking.time}</p>
                            <span>{booking.status}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}