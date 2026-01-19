export type Sport = "Futsal" | "Pickleball" | "Basketball" | "Badminton" | "Other";

export type Venue = {
  id: string;
  name: string;
  sport: Sport;
  locationHint: string;
  courts: Array<{
    id: string;
    name: string;
  }>;
  slotTimes: string[]; // e.g., ["06:00", "07:00", ...]
};
