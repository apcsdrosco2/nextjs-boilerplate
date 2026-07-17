"use client";

import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import { APPLICATION_STATUSES } from "@/lib/applications";
import { updateApplicationStatus } from "./actions";

export function StatusSelect({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const [value, setValue] = useState(status);
  const [isPending, startTransition] = useTransition();

  function handleChange(next: string) {
    const previous = value;
    setValue(next);
    startTransition(async () => {
      const result = await updateApplicationStatus(id, next);
      if (result?.error) {
        setValue(previous);
        toast.error(result.error);
      }
    });
  }

  return (
    <select
      value={value}
      disabled={isPending}
      onChange={(e) => handleChange(e.target.value)}
      aria-label="Update status"
      className="h-11 min-h-11 rounded-md border border-pink-200 bg-white px-2 text-sm text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 disabled:opacity-60 sm:h-9 sm:min-h-9 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50"
    >
      {APPLICATION_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
