export default function Loading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-live="polite">
      <div className="flex flex-col gap-2">
        <div className="h-7 w-40 animate-pulse rounded-md bg-pink-100 dark:bg-pink-900" />
        <div className="h-4 w-64 animate-pulse rounded-md bg-pink-100 dark:bg-pink-900" />
      </div>
      <div className="h-11 w-full max-w-xs animate-pulse rounded-lg bg-pink-100 dark:bg-pink-900" />
      <div className="flex flex-col gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-16 w-full animate-pulse rounded-xl bg-pink-100 dark:bg-pink-900"
          />
        ))}
      </div>
      <span className="sr-only">Loading applications...</span>
    </div>
  );
}
