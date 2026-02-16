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