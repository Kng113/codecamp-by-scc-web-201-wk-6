// export default function LoadingVenue() {
//   return (
//     <main className="mx-auto max-w-3xl p-6">
//       <div className="h-6 w-48 animate-pulse rounded bg-black/10" />
//       <div className="mt-3 h-4 w-64 animate-pulse rounded bg-black/10" />
//       <div className="mt-8 h-40 animate-pulse rounded bg-black/10" />
//     </main>
//   );
// }
export default function LoadingVenue() {
  return (
    <main
      className="mx-auto max-w-3xl p-6"
      aria-busy="true"
      aria-label="Loading venue"
    >
      <div className="space-y-3">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>

      <Skeleton className="mt-8 h-40 w-full" />
    </main>
  )
}

function Skeleton({ className }: { className: string }) {
  return (
    <div
      className={`animate-pulse rounded bg-black/10 ${className}`}
    />
  )
}