"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { APPLICATION_STATUSES } from "@/lib/applications";

export function Toolbar({ onAdd }: { onAdd: () => void }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const [search, setSearch] = useState(searchParams.get("q") ?? "");

  const status = searchParams.get("status") ?? "";

  // Debounce search input -> URL param.
  useEffect(() => {
    const handle = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (search) {
        params.set("q", search);
      } else {
        params.delete("q");
      }
      startTransition(() => {
        router.replace(`/applications?${params.toString()}`);
      });
    }, 300);
    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  function updateStatus(value: string) {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("status", value);
    } else {
      params.delete("status");
    }
    router.replace(`/applications?${params.toString()}`);
  }

  function clearFilters() {
    setSearch("");
    router.replace("/applications");
  }

  const hasFilters = Boolean(search || status);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-400 dark:text-pink-500"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company or title..."
            aria-label="Search applications"
            className="h-11 w-full rounded-lg border border-pink-200 bg-white pl-9 pr-3 text-base text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50 dark:focus:border-pink-400"
          />
        </div>

        <select
          value={status}
          onChange={(e) => updateStatus(e.target.value)}
          aria-label="Filter by status"
          className="h-11 rounded-lg border border-pink-200 bg-white px-3 text-base text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50"
        >
          <option value="">All statuses</option>
          {APPLICATION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {hasFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="flex h-11 min-h-11 items-center justify-center rounded-lg px-3 text-sm font-medium text-rose-600 hover:bg-pink-100 dark:text-pink-300 dark:hover:bg-pink-900/50"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="flex h-11 min-h-11 items-center justify-center gap-1.5 rounded-lg bg-pink-600 px-4 text-base font-medium text-white transition-colors hover:bg-pink-700 dark:bg-pink-500 dark:text-rose-950 dark:hover:bg-pink-400"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
        Add application
      </button>
    </div>
  );
}
