import { NextResponse } from "next/server";
import { db } from "@/lib/firebase/firestore";
import { doc, runTransaction, serverTimestamp } from "firebase/firestore";

function toBookingId(venueId: string, courtId: string, slotTime: string) {
  const safeTime = slotTime.replace(":", "-");
  return `${venueId}__${courtId}__${safeTime}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const venueId = String(body.venueId ?? "");
    const courtId = String(body.courtId ?? "");
    const slotTime = String(body.slotTime ?? "");

    if (!venueId || !courtId || !slotTime) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const bookingId = toBookingId(venueId, courtId, slotTime);
    const bookingRef = doc(db, "bookings", bookingId);

    await runTransaction(db, async (tx) => {
      const existing = await tx.get(bookingRef);
      if (existing.exists()) {
        // Slot already booked
        throw new Error("ALREADY_BOOKED");
      }

      tx.set(bookingRef, {
        venueId,
        courtId,
        slotTime,
        createdAt: serverTimestamp(),
      });
    });

    return NextResponse.json({ ok: true, bookingId });
  } catch (err: any) {
    if (String(err?.message) === "ALREADY_BOOKED") {
      return NextResponse.json({ error: "Slot already booked" }, { status: 409 });
    }
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}