import { BookingPanel } from "@/components/booking/BookingPanel";
import { getVenueById } from "@/lib/venues/venueRepo";

import { getVenues } from "@/lib/venues/venueRepo";

export async function generateStaticParams() {
  const venues = await getVenues();
  return venues.map((v) => ({ venueId: v.id }));
}

export default async function VenueDetailPage({
  params,
}: {
  params: { venueId: string };
}) {
  const venue = await getVenueById(params.venueId);

  if (!venue) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-2xl font-semibold">Venue not found</h1>
        <p className="mt-2 opacity-80">
          TODO: During Lab Step 7, replace this with{" "}
          <span className="font-mono">notFound()</span> behavior and the full
          venue detail UI.
        </p>
      </main>
    );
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

      <p className="mt-6 text-sm opacity-80">
        TODO: Replace this entire page with the Lab Step 7 code (including
        <span className="font-mono"> notFound()</span> and optional{" "}
        <span className="font-mono">generateStaticParams</span>).
      </p>
    </main>
  );
}
