import Link from "next/link";
// import { venues } from "@/data/venues";
import { getVenues } from "@/lib/venues/venueRepo";
import VenuesFilterBar from "@/components/venues/VenuesFilterBar";
import { Suspense } from "react";
import Loading from "./[venueId]/loading";
 
export default async function VenuesPage() {
  const venues = await getVenues();
  // console.log(venues)
  
  return (
    <main className="mx-auto max-w-3xl p-6">
      <Suspense fallback={<Loading />}>
        <div>
          <VenuesFilterBar />          
        </div>
      </Suspense>

      <h1 className="text-2xl font-semibold">Venues</h1>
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
// function Loading() {
//   return <h2>🌀 Loading...</h2>;
// }