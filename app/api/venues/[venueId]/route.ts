import { NextResponse } from "next/server";
import { getVenueById } from "@/lib/venues/venueRepo";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ venueId: string }> }
) {
  const { venueId } = await params;
  const venue = await getVenueById(venueId);

  if (!venue) {
    return NextResponse.json({ error: "Venue not found" }, { status: 404 });
  }

  return NextResponse.json({ venue });
}
