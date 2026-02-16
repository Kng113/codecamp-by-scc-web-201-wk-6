// import { redirect } from 'next/navigation';
import { Booking } from "@/lib/booking/bookingTypes";
import MyBookingsClient from '@/components/booking/MyBookingsClient';

export const metadata = {
    title: 'My Bookings',
    description: 'View and manage your bookings',
};

async function getBookings() { //userID
    try {
        const response = await fetch(`/api/bookings/`); //${userId}
        // const response = await fetch(`/api/my-bookings/`); --- IGNORE ---
        // const response = await fetch(`/api/bookings/${userId}`); --- IGNORE ---
        return response.json();
        // const response = await fetch(`api/bookings/`, { //${userId}
        //     method: 'GET',
        //     // headers: {
        //     //     'Authorization': `Bearer ${'user-token-here'}`, // Replace with actual auth token logic //${process.env.API_TOKEN}
        //     // },
        //     // cache: 'no-store',
        // });

        // if (!response.ok) throw new Error('Failed to fetch bookings');
        // return response.json();
    } catch (error) {
        console.error('Error fetching bookings:', error);
        return [];
    }
}

export default async function MyBookingsPage() {
    // return <MyBookingsClient />;
    // Get user ID from session/auth (adjust based on your auth solution)
    // const userId = 'user-id-here'; // Replace with actual auth logic

    // if (!userId) {
    //     redirect('/login');
    // }

    // const bookings = await getBookings(userId);
    const bookings: Booking[] = await getBookings(); // Replace with actual data fetching logic

    return (
        <main className="container mx-auto py-8">
            <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
            
            {bookings.length === 0 ? (
                <p className="text-gray-500">No bookings found.</p>
            ) : (
                <section className="mt-6 rounded border p-4">
                        <h2 className="font-semibold">Booking lists</h2>
                        <MyBookingsClient  />
                </section>
            )}
        </main>
    );
}
                // <div className="grid gap-4">
                //     {bookings.map((booking: Booking) => (
                //         <div key={booking.id} className="border rounded-lg p-4">
                //             <h2 className="font-semibold">{booking.courtId}</h2>
                //             <p className="text-sm text-gray-600">{booking.slotTime}</p>
                //         </div>
                //     ))}
                // </div>