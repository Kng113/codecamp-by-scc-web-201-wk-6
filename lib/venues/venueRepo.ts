// import { venues } from "@/data/venues";
// import { Venue } from "./venueTypes";

// /**
//  * Week 6 Lab Starter Note:
//  * This matches the intended "repo layer" used in the lab.
//  * Students will keep or refine this during Lab Step 5.
//  */
// export async function getVenues(): Promise<Venue[]> {
//   return venues;
// }

// export async function getVenueById(id: string): Promise<Venue | null> {
//   return venues.find((v) => v.id === id) ?? null;
// }

// export async function getCourtById(
//   venueId: string,
//   courtId: string
// ): Promise<Venue["courts"][0] | null> {
//   const venue = await getVenueById(venueId);
//   if (!venue) return null;

//   return venue.courts.find((c) => c.id === courtId) ?? null;
// }
import { db } from "@/lib/firebase/firestore";
import { Venue } from "./venueTypes";
import { collection, doc, DocumentData, getDoc, getDocs } from "firebase/firestore";

function venueFromDoc(docId: string, data: DocumentData): Venue {
  // We assume data matches the Venue shape you used in Week 6.
  // For production, you’d validate this more strictly.
  return {
    id: docId,
    name: data.name,
    sport: data.sport,
    locationHint: data.locationHint,
    courts: data.courts ?? [],
    slotTimes: data.slotTimes ?? [],
  };
}

export async function getVenues(): Promise<Venue[]> {
  const snap = await getDocs(collection(db, "venues"));
  // console.log(">>>>>>>>>>>Venue docs snap:", snap);
  return snap.docs.map((d) => venueFromDoc(d.id, d.data()));
}

export async function getVenueById(id: string): Promise<Venue | null> {
  const venueCollection = collection(db, "venues")
  const ref = doc(venueCollection, id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return venueFromDoc(snap.id, snap.data());
}