import { NextResponse } from "next/server";
import { getVenues } from "@/lib/venues/venueRepo";

export async function GET() {
  const venues = await getVenues();

  // Week 6 Lab note: Students will keep this shape and learn Route Handlers in Step 8.
  return NextResponse.json({ venues });
}
