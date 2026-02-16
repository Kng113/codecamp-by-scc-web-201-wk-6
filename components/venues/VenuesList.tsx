// Implement as per required--optional for now

// import Link from "next/link"
// import { getVenues } from "@/lib/venues/venueRepo"

// interface VenuesListProps {
//   search?: string
//   sport?: string
// }

// export default async function VenuesList({ search, sport }: VenuesListProps) {
//   // Fetch filtered venues from your repo
//   const venues = await getVenues({ search, sport })

//   if (venues.length === 0) {
//     return <p className="mt-4 text-gray-500">No venues found.</p>
//   }

//   return (
//     <ul className="mt-4 space-y-3">
//       {venues.map((v) => (
//         <li key={v.id} className="rounded border p-4">
//           <div className="flex items-center justify-between gap-4">
//             <div>
//               <div className="font-semibold">{v.name}</div>
//               <div className="text-sm opacity-75">
//                 {v.sport} • {v.locationHint}
//               </div>
//             </div>

//             <Link className="underline" href={`/venues/${v.id}`}>
//               View →
//             </Link>
//           </div>
//         </li>
//       ))}
//     </ul>
//   )
// }
