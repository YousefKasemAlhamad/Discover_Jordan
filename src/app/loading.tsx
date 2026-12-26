export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4 py-20"
    >
      <div className="flex flex-col items-center gap-3">
        <span
          aria-hidden="true"
          className="h-9 w-9 animate-spin rounded-full border-3 border-border border-t-primary"
        />
        <span className="text-sm font-medium text-muted">Loading…</span>
      </div>
    </div>
  );
}
