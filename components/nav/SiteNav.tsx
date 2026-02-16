import Link from "next/link";

export function SiteNav() {
      return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-3xl items-center gap-4 p-4">
        <Link href="/" className="font-semibold">
          Booking System
        </Link>
        <Link href="/venues" className="underline opacity-80 hover:opacity-100">
          Venues
        </Link>
        <Link href="/my-bookings" className="underline opacity-80 hover:opacity-100">
          My Bookings
        </Link>
        <Link href="/ops" className="underline opacity-80 hover:opacity-100">
          Ops Dashboard
        </Link>
      </nav>
    </header>
  );
}
