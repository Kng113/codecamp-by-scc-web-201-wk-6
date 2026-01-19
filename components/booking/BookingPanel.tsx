import { Venue } from "@/lib/venues/venueTypes";

export function BookingPanel({ venue }: { venue: Venue }) {
  return (
    <div className="mt-4 rounded border p-3 text-sm opacity-80">
      <div className="font-semibold">BookingPanel (placeholder)</div>
      <p className="mt-2">
        Venue: <span className="font-mono">{venue.id}</span>
      </p>
      <p className="mt-2">
        TODO: Replace this file during Lab Step 10 with the full client booking
        UI (useState/useEffect/localStorage).
      </p>
    </div>
  );
}
