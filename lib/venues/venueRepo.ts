import { venues } from "@/data/venues";
import { Venue } from "./venueTypes";

/**
 * Week 6 Lab Starter Note:
 * This matches the intended "repo layer" used in the lab.
 * Students will keep or refine this during Lab Step 5.
 */
export async function getVenues(): Promise<Venue[]> {
  return venues;
}

export async function getVenueById(id: string): Promise<Venue | null> {
  return venues.find((v) => v.id === id) ?? null;
}
