import Link from "next/link";

export default function NotFoundVenuePage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">Venue Not Found</h1>
      <p className="mt-4 text-gray-600">
        The venue you are looking for does not exist. Please check the URL or
        return to the{" "}
        <Link href="/venues" className="underline">
          venues list
        </Link>
        .
      </p>
    </main>
  );
}