import { NextResponse } from "next/server";
import { getVenues } from "@/lib/venues/venueRepo";

export async function GET() {

  const venues = await getVenues();

  const numberOfVenues = venues.length;

  const numberOfCourts = venues.reduce(
    (total, venue) => total + venue.courts.length,
    0
  );

  const sportsAvailable = Array.from(
    new Set(
      venues.flatMap((venue) => venue.sport
      )
    )
  )

  return NextResponse.json({
    numberOfVenues,
    numberOfCourts,
    sportsAvailable,
  });
}
