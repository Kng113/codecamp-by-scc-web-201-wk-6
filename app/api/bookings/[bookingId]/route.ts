import { NextResponse } from "next/server";
import { db } from "@/lib/firebase/firestore";
import { deleteDoc, doc } from "firebase/firestore";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ bookingId: string }> }
) {
  
  const { bookingId } = await params;

  if (!bookingId) {
    return NextResponse.json({ error: "Missing bookingId" }, { status: 400 });
  }

  await deleteDoc(doc(db, "bookings", bookingId));
  return NextResponse.json({ ok: true });
}