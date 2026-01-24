import Link from "next/link";
import { venues } from "@/data/venues";

export default function VenuesPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">Venues</h1>

      {/* <p className="mt-2 opacity-80">
        TODO: Replace this page during Lab Step 6 with the server component that
        calls <span className="font-mono">getVenues()</span>.
      </p> */}

      <ul className="mt-4 space-y-3">
        {venues.map((v) => (
          <li key={v.id} className="rounded border p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="font-semibold">{v.name}</div>
                <div className="text-sm opacity-75">
                  {v.sport} • {v.locationHint}
                </div>
              </div>

              <Link className="underline" href={`/venues/${v.id}`}>
                View →
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}