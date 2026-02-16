import { notFound } from "next/navigation";
import { getVenueById } from "@/lib/venues/venueRepo";
import { BookingPanel } from "@/components/booking/BookingPanel";

import { getVenues } from "@/lib/venues/venueRepo";

export async function generateStaticParams() {
  const venues = await getVenues();
  return venues.map((v) => ({ venueId: v.id }));
}

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ venueId: string }>;
}) {
  const { venueId } = await params
  const venue = await getVenueById(venueId);
  // console.log("venue id is: ",venue);

  if (!venue) {
    //console.log("Venue not found:")
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl p-6">

      <h1 className="text-2xl font-semibold">{venue.name}</h1>
      <p className="mt-1 opacity-75">
        {venue.sport} • {venue.locationHint}
      </p>

      <section className="mt-6 rounded border p-4">
        <h2 className="font-semibold">Book a slot</h2>
        <BookingPanel venue={venue} />
      </section>
    </main>
  );
}