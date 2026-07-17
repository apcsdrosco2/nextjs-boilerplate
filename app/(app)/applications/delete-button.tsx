"use client";

import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import { deleteApplication } from "./actions";

export function DeleteButton({
  id,
  label,
}: {
  id: string;
  label: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-rose-500 dark:text-pink-400">
          Delete?
        </span>
        <button
          type="button"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              const result = await deleteApplication(id);
              if (result?.error) {
                toast.error(result.error);
                setConfirming(false);
              } else {
                toast.success(`Removed ${label}`);
              }
            })
          }
          className="flex h-11 min-h-11 items-center justify-center rounded-md bg-red-600 px-2.5 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-60 sm:h-9 sm:min-h-9"
        >
          {isPending ? "Deleting..." : "Confirm"}
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() => setConfirming(false)}
          className="flex h-11 min-h-11 items-center justify-center rounded-md border border-pink-200 px-2.5 text-xs font-medium text-rose-700 sm:h-9 sm:min-h-9 dark:border-pink-800 dark:text-pink-200"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      aria-label={`Delete ${label}`}
      className="flex h-11 w-11 min-h-11 min-w-11 items-center justify-center rounded-md text-rose-400 hover:bg-red-50 hover:text-red-600 sm:h-9 sm:w-9 sm:min-h-9 sm:min-w-9 dark:text-pink-500 dark:hover:bg-red-950/40 dark:hover:text-red-400"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2m2 0-1 12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
