import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-semibold">{siteConfig.facilityName}</h1>

      <p className="mt-2 text-lg opacity-80">
        Book {siteConfig.sportName} time slots in {siteConfig.city}.
      </p>

      <div className="mt-6">
        <Link className="underline" href="/venues">
          View venues →
        </Link>
      </div>
      
    </main>
  );
}
