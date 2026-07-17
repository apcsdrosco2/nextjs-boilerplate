"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { updatePassword, type UpdatePasswordState } from "./actions";

const initialState: UpdatePasswordState = {};

export function UpdatePasswordForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    updatePassword,
    initialState
  );

  const success = !state.error && state !== initialState;

  useEffect(() => {
    if (success) {
      const timeout = setTimeout(() => router.replace("/"), 1500);
      return () => clearTimeout(timeout);
    }
  }, [success, router]);

  if (success) {
    return (
      <div
        role="status"
        className="rounded-lg bg-green-50 px-4 py-4 text-sm text-green-800 dark:bg-green-950/40 dark:text-green-400"
      >
        Password updated. Taking you to your dashboard...
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="password"
          className="text-sm font-medium text-rose-700 dark:text-pink-300"
        >
          New password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
          className="h-11 rounded-lg border border-pink-200 bg-white px-3 text-base text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50 dark:focus:border-pink-400"
        />
        <p className="text-xs text-rose-500 dark:text-pink-400">
          At least 6 characters.
        </p>
      </div>

      {state.error ? (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
        >
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="flex h-11 min-h-11 items-center justify-center rounded-lg bg-pink-600 px-4 text-base font-medium text-white transition-colors hover:bg-pink-700 disabled:opacity-60 dark:bg-pink-500 dark:text-rose-950 dark:hover:bg-pink-400"
      >
        {isPending ? "Updating..." : "Update password"}
      </button>
    </form>
  );
}
