import { Venue } from "@/lib/venues/venueTypes";

/**
 * Week 6 Lab Starter Note:
 * Students will expand/adjust this list in Lab Step 4.2.
 */
export const venues: Venue[] = [
  {
    id: "starter-venue",
    name: "Starter Venue",
    sport: "Other",
    locationHint: "Edit this during the lab",
    courts: [{ id: "court-a", name: "Court A" }],
    slotTimes: ["07:00", "08:00", "09:00"],
  },
];
