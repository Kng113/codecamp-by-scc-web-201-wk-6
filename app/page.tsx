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

      {/* <div className="mt-10 rounded border p-4 text-sm opacity-80">
        <div className="font-semibold">Week 6 Lab Starter</div>
        <p className="mt-2">
          This repo contains placeholders. Follow the Week 6 Lab instructions
          and replace TODO sections step-by-step.
        </p>
      </div> */}
    </main>
  );
}
