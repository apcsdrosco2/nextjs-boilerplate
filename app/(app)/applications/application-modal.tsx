"use client";

import { useActionState, useEffect, useRef } from "react";
import { APPLICATION_STATUSES, type Application } from "@/lib/applications";
import {
  createApplication,
  updateApplication,
  type ApplicationFormState,
} from "./actions";

const initialState: ApplicationFormState = {};

export function ApplicationModal({
  open,
  onClose,
  application,
}: {
  open: boolean;
  onClose: () => void;
  application?: Application | null;
}) {
  const isEdit = Boolean(application);
  const action = isEdit
    ? updateApplication.bind(null, application!.id)
    : createApplication;

  const [state, formAction, isPending] = useActionState(
    action,
    initialState
  );
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasPending = useRef(false);

  // Close on successful submit (no error, pending just finished).
  useEffect(() => {
    if (wasPending.current && !isPending && !state.error) {
      onClose();
    }
    wasPending.current = isPending;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPending, state.error]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-20 flex items-end justify-center bg-rose-950/40 sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-modal-title"
        className="flex max-h-[90vh] w-full flex-col overflow-y-auto rounded-t-2xl bg-white p-6 shadow-xl sm:max-w-md sm:rounded-2xl dark:bg-rose-950"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="application-modal-title"
            className="text-lg font-semibold text-rose-950 dark:text-pink-50"
          >
            {isEdit ? "Edit application" : "Add application"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full text-rose-500 hover:bg-pink-50 dark:text-pink-400 dark:hover:bg-pink-900/50"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="companyName"
              className="text-sm font-medium text-rose-700 dark:text-pink-300"
            >
              Company name
            </label>
            <input
              id="companyName"
              name="companyName"
              required
              defaultValue={application?.company_name}
              className="h-11 rounded-lg border border-pink-200 bg-white px-3 text-base text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="jobTitle"
              className="text-sm font-medium text-rose-700 dark:text-pink-300"
            >
              Job title
            </label>
            <input
              id="jobTitle"
              name="jobTitle"
              required
              defaultValue={application?.job_title}
              className="h-11 rounded-lg border border-pink-200 bg-white px-3 text-base text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="jobUrl"
              className="text-sm font-medium text-rose-700 dark:text-pink-300"
            >
              Job URL <span className="text-rose-400 dark:text-pink-500">(optional)</span>
            </label>
            <input
              id="jobUrl"
              name="jobUrl"
              type="url"
              placeholder="https://..."
              defaultValue={application?.job_url ?? ""}
              className="h-11 rounded-lg border border-pink-200 bg-white px-3 text-base text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="status"
              className="text-sm font-medium text-rose-700 dark:text-pink-300"
            >
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={application?.status ?? "Applied"}
              className="h-11 rounded-lg border border-pink-200 bg-white px-3 text-base text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50"
            >
              {APPLICATION_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="notes"
              className="text-sm font-medium text-rose-700 dark:text-pink-300"
            >
              Notes <span className="text-rose-400 dark:text-pink-500">(optional)</span>
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              defaultValue={application?.notes ?? ""}
              className="rounded-lg border border-pink-200 bg-white px-3 py-2 text-base text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50"
            />
          </div>

          {state.error ? (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
            >
              {state.error}
            </p>
          ) : null}

          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 min-h-11 items-center justify-center rounded-lg border border-pink-200 px-4 text-base font-medium text-rose-700 hover:bg-pink-50 dark:border-pink-800 dark:text-pink-200 dark:hover:bg-pink-900/50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex h-11 min-h-11 items-center justify-center rounded-lg bg-pink-600 px-4 text-base font-medium text-white transition-colors hover:bg-pink-700 disabled:opacity-60 dark:bg-pink-500 dark:text-rose-950 dark:hover:bg-pink-400"
            >
              {isPending
                ? isEdit
                  ? "Saving..."
                  : "Adding..."
                : isEdit
                  ? "Save changes"
                  : "Add application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
