import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  APPLICATION_STATUSES,
  STATUS_STYLES,
  type Application,
} from "@/lib/applications";
import { StatusBadge } from "./applications/status-badge";
import { RealtimeStatusToasts } from "./realtime-status-toasts";

export const dynamic = "force-dynamic";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    redirect("/login");
  }

  const { data: applications, error } = await supabase
    .from("applications")
    .select("*")
    .order("application_date", { ascending: false });

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-6 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400">
        Couldn&apos;t load your dashboard: {error.message}
      </div>
    );
  }

  const all: Application[] = applications ?? [];
  const total = all.length;
  const counts = APPLICATION_STATUSES.reduce<Record<string, number>>(
    (acc, status) => {
      acc[status] = all.filter((app) => app.status === status).length;
      return acc;
    },
    {}
  );
  const recent = all.slice(0, 10);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-rose-950 dark:text-pink-50">
          Dashboard
        </h1>
        <p className="text-sm text-rose-600 dark:text-pink-300">
          A snapshot of your job search.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="col-span-2 flex flex-col gap-1 rounded-xl border border-pink-100 bg-white p-4 sm:col-span-1 dark:border-pink-900 dark:bg-rose-950">
          <span className="text-sm text-rose-500 dark:text-pink-400">
            Total
          </span>
          <span className="text-2xl font-semibold text-rose-950 dark:text-pink-50">
            {total}
          </span>
        </div>
        {APPLICATION_STATUSES.map((status) => (
          <div
            key={status}
            className="flex flex-col gap-1 rounded-xl border border-pink-100 bg-white p-4 dark:border-pink-900 dark:bg-rose-950"
          >
            <span className="flex items-center gap-1.5 text-sm text-rose-500 dark:text-pink-400">
              <span
                className={`h-1.5 w-1.5 rounded-full ${STATUS_STYLES[status].dot}`}
                aria-hidden="true"
              />
              {status}
            </span>
            <span className="text-2xl font-semibold text-rose-950 dark:text-pink-50">
              {counts[status]}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-rose-950 dark:text-pink-50">
            Recent applications
          </h2>
          <Link
            href="/applications"
            className="text-sm font-medium text-rose-600 underline-offset-2 hover:underline dark:text-pink-300"
          >
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-pink-200 py-16 text-center dark:border-pink-800">
            <p className="text-base font-medium text-rose-950 dark:text-pink-50">
              No applications yet
            </p>
            <p className="text-sm text-rose-500 dark:text-pink-400">
              Start tracking your job search by adding your first application.
            </p>
            <Link
              href="/applications"
              className="mt-2 flex h-11 min-h-11 items-center justify-center rounded-lg bg-pink-600 px-4 text-base font-medium text-white transition-colors hover:bg-pink-700 dark:bg-pink-500 dark:text-rose-950 dark:hover:bg-pink-400"
            >
              Add your first application
            </Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {recent.map((app) => (
              <li
                key={app.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-pink-100 bg-white p-4 dark:border-pink-900 dark:bg-rose-950"
              >
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="truncate text-sm font-medium text-rose-950 dark:text-pink-50">
                    {app.company_name}
                  </span>
                  <span className="truncate text-sm text-rose-600 dark:text-pink-300">
                    {app.job_title}
                  </span>
                </div>
                <div className="flex flex-shrink-0 flex-col items-end gap-1">
                  <StatusBadge status={app.status} />
                  <span className="text-xs text-rose-500 dark:text-pink-400">
                    {formatDate(app.application_date)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <RealtimeStatusToasts userId={userData.user.id} />
    </div>
  );
}
