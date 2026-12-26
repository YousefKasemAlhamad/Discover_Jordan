export default function PlaceLoading() {
  return (
    <div
      role="status"
      aria-label="Loading destination"
      style={{ padding: "100px 40px", maxWidth: 900, margin: "0 auto" }}
    >
      {/* Governorate & Title skeleton */}
      <div className="h-5 w-28 animate-pulse rounded-md bg-border/70" />
      <div className="mt-3 h-12 w-64 max-w-full animate-pulse rounded-xl bg-border/80" />

      {/* Cover image skeleton */}
      <div className="my-6 aspect-[16/10] w-full animate-pulse rounded-2xl border border-border bg-surface" />

      {/* Description lines */}
      <div className="space-y-2.5">
        <div className="h-4 w-full animate-pulse rounded bg-border/70" />
        <div className="h-4 w-11/12 animate-pulse rounded bg-border/70" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-border/70" />
      </div>

      {/* Gallery grid skeleton */}
      <div className="mt-12">
        <div className="mb-4 h-8 w-32 animate-pulse rounded-lg bg-border/80" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-52 w-full animate-pulse rounded-xl border border-border bg-surface"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
