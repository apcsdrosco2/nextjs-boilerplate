"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Application } from "@/lib/applications";
import { Toolbar } from "./toolbar";
import { ApplicationModal } from "./application-modal";
import { StatusSelect } from "./status-select";
import { DeleteButton } from "./delete-button";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function ApplicationsList({
  applications,
}: {
  applications: Application[];
}) {
  const searchParams = useSearchParams();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Application | null>(null);

  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const statusFilter = searchParams.get("status") ?? "";
  const [sort, setSort] = useState<{
    field: "application_date" | "company_name";
    direction: "asc" | "desc";
  }>({ field: "application_date", direction: "desc" });

  function toggleSort(field: "application_date" | "company_name") {
    setSort((prev) =>
      prev.field === field
        ? { field, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { field, direction: "asc" }
    );
  }

  const filtered = useMemo(() => {
    const result = applications.filter((app) => {
      const matchesQuery =
        !query ||
        app.company_name.toLowerCase().includes(query) ||
        app.job_title.toLowerCase().includes(query);
      const matchesStatus = !statusFilter || app.status === statusFilter;
      return matchesQuery && matchesStatus;
    });

    const direction = sort.direction === "asc" ? 1 : -1;
    return [...result].sort((a, b) => {
      if (sort.field === "company_name") {
        return a.company_name.localeCompare(b.company_name) * direction;
      }
      return (
        (new Date(a.application_date).getTime() -
          new Date(b.application_date).getTime()) *
        direction
      );
    });
  }, [applications, query, statusFilter, sort]);

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(app: Application) {
    setEditing(app);
    setModalOpen(true);
  }

  return (
    <div className="flex flex-col gap-4">
      <Toolbar onAdd={openAdd} />

      {applications.length === 0 ? (
        <EmptyState onAdd={openAdd} />
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-pink-200 py-12 text-center dark:border-pink-800">
          <p className="text-sm font-medium text-rose-700 dark:text-pink-200">
            No applications match your filters.
          </p>
          <p className="text-sm text-rose-500 dark:text-pink-400">
            Try a different search term or clear the status filter.
          </p>
        </div>
      ) : (
        <>
          {/* Mobile: sort control (table headers below serve this role on desktop) */}
          <div className="flex items-center gap-2 sm:hidden">
            <span className="text-xs font-medium text-rose-500 dark:text-pink-400">
              Sort by
            </span>
            <select
              value={`${sort.field}:${sort.direction}`}
              onChange={(e) => {
                const [field, direction] = e.target.value.split(":") as [
                  "application_date" | "company_name",
                  "asc" | "desc",
                ];
                setSort({ field, direction });
              }}
              aria-label="Sort applications"
              className="h-11 min-h-11 rounded-md border border-pink-200 bg-white px-2 text-sm text-rose-950 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 dark:border-pink-800 dark:bg-rose-950 dark:text-pink-50"
            >
              <option value="application_date:desc">Date (newest)</option>
              <option value="application_date:asc">Date (oldest)</option>
              <option value="company_name:asc">Company (A-Z)</option>
              <option value="company_name:desc">Company (Z-A)</option>
            </select>
          </div>

          {/* Mobile: stacked cards */}
          <ul className="flex flex-col gap-3 sm:hidden">
            {filtered.map((app) => (
              <li
                key={app.id}
                className="rounded-xl border border-pink-100 bg-white p-4 dark:border-pink-900 dark:bg-rose-950"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5">
                    <button
                      type="button"
                      onClick={() => openEdit(app)}
                      className="text-left text-base font-medium text-rose-950 underline-offset-2 hover:underline dark:text-pink-50"
                    >
                      {app.company_name}
                    </button>
                    <span className="text-sm text-rose-600 dark:text-pink-300">
                      {app.job_title}
                    </span>
                  </div>
                  <DeleteButton id={app.id} label={app.company_name} />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <StatusSelect id={app.id} status={app.status} />
                  <span className="text-xs text-rose-500 dark:text-pink-400">
                    {formatDate(app.application_date)}
                  </span>
                </div>
                {app.job_url ? (
                  <Link
                    href={app.job_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-medium text-rose-600 underline-offset-2 hover:underline dark:text-pink-300"
                  >
                    View posting
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>

          {/* Desktop: table */}
          <div className="hidden overflow-x-auto rounded-xl border border-pink-100 sm:block dark:border-pink-900">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-pink-50 text-xs uppercase tracking-wide text-rose-500 dark:bg-pink-900/40 dark:text-pink-400">
                <tr>
                  <th className="px-4 py-3 font-medium">
                    <SortHeader
                      label="Company"
                      field="company_name"
                      sort={sort}
                      onSort={toggleSort}
                    />
                  </th>
                  <th className="px-4 py-3 font-medium">Job title</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">
                    <SortHeader
                      label="Applied"
                      field="application_date"
                      sort={sort}
                      onSort={toggleSort}
                    />
                  </th>
                  <th className="px-4 py-3 font-medium">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-100 dark:divide-pink-900">
                {filtered.map((app) => (
                  <tr
                    key={app.id}
                    className="bg-white dark:bg-rose-950"
                  >
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => openEdit(app)}
                        className="font-medium text-rose-950 underline-offset-2 hover:underline dark:text-pink-50"
                      >
                        {app.company_name}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-rose-700 dark:text-pink-300">
                      {app.job_title}
                    </td>
                    <td className="px-4 py-3">
                      <StatusSelect id={app.id} status={app.status} />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-rose-600 dark:text-pink-300">
                      {formatDate(app.application_date)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        {app.job_url ? (
                          <Link
                            href={app.job_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View posting for ${app.company_name}`}
                            className="flex h-9 w-9 items-center justify-center rounded-md text-rose-500 hover:bg-pink-50 dark:text-pink-400 dark:hover:bg-pink-900/50"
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
                                d="M14 5h5v5M19 5 10 14M12 5H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </Link>
                        ) : null}
                        <DeleteButton id={app.id} label={app.company_name} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <ApplicationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        application={editing}
      />
    </div>
  );
}

function SortHeader({
  label,
  field,
  sort,
  onSort,
}: {
  label: string;
  field: "application_date" | "company_name";
  sort: { field: string; direction: "asc" | "desc" };
  onSort: (field: "application_date" | "company_name") => void;
}) {
  const isActive = sort.field === field;
  return (
    <button
      type="button"
      onClick={() => onSort(field)}
      className="flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-rose-500 hover:text-rose-950 dark:text-pink-400 dark:hover:text-pink-50"
      aria-label={`Sort by ${label} (${isActive && sort.direction === "asc" ? "descending" : "ascending"})`}
    >
      {label}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className={`h-3 w-3 transition-transform ${
          isActive ? "opacity-100" : "opacity-30"
        } ${isActive && sort.direction === "asc" ? "rotate-180" : ""}`}
        aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-pink-200 py-16 text-center dark:border-pink-800">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 dark:bg-pink-900/50">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          className="h-6 w-6 text-rose-500 dark:text-pink-400"
          aria-hidden="true"
        >
          <path
            d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1m-9 0h12a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-base font-medium text-rose-950 dark:text-pink-50">
          No applications yet
        </p>
        <p className="text-sm text-rose-500 dark:text-pink-400">
          Start tracking your job search by adding your first application.
        </p>
      </div>
      <button
        type="button"
        onClick={onAdd}
        className="mt-2 flex h-11 min-h-11 items-center justify-center rounded-lg bg-pink-600 px-4 text-base font-medium text-white transition-colors hover:bg-pink-700 dark:bg-pink-500 dark:text-rose-950 dark:hover:bg-pink-400"
      >
        Add your first application
      </button>
    </div>
  );
}
