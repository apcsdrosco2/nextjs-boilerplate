export default function Loading() {
  return (
    <div className="flex flex-col gap-8" aria-busy="true" aria-live="polite">
      <div className="flex flex-col gap-2">
        <div className="h-7 w-40 animate-pulse rounded-md bg-pink-100 dark:bg-pink-900" />
        <div className="h-4 w-56 animate-pulse rounded-md bg-pink-100 dark:bg-pink-900" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-20 w-full animate-pulse rounded-xl bg-pink-100 dark:bg-pink-900"
          />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <div className="h-6 w-48 animate-pulse rounded-md bg-pink-100 dark:bg-pink-900" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-16 w-full animate-pulse rounded-xl bg-pink-100 dark:bg-pink-900"
          />
        ))}
      </div>
      <span className="sr-only">Loading dashboard...</span>
    </div>
  );
}
