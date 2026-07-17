import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { RealtimeStatusToasts } from "../realtime-status-toasts";
import { ApplicationsList } from "./applications-list";

export const dynamic = "force-dynamic";

export default async function ApplicationsPage() {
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
        Couldn&apos;t load your applications: {error.message}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-rose-950 dark:text-pink-50">
          Applications
        </h1>
        <p className="text-sm text-rose-600 dark:text-pink-300">
          Track and manage every application in one place.
        </p>
      </div>

      <ApplicationsList applications={applications ?? []} />

      <RealtimeStatusToasts userId={userData.user.id} />
    </div>
  );
}
