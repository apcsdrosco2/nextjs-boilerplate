"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase/client";
import type { Application } from "@/lib/applications";

const STATUS_ICON: Record<string, string> = {
  Applied: "\u2192",
  Interviewing: "\u2197",
  "Offer Received": "\u2713",
  Rejected: "\u2717",
  Accepted: "\u2605",
};

/**
 * Subscribes to Realtime changes on the current user's applications.
 * Shows a toast when an application's status changes, and refreshes the
 * current route's Server Component data on any insert/update/delete so
 * lists and dashboard counts stay in sync without a manual reload.
 */
export function RealtimeStatusToasts({ userId }: { userId: string }) {
  const router = useRouter();
  const knownStatus = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel(`applications-changes-${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "applications",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          if (payload.eventType === "UPDATE") {
            const next = payload.new as Application;
            const prevStatus = knownStatus.current.get(next.id);

            if (prevStatus && prevStatus !== next.status) {
              const icon = STATUS_ICON[next.status] ?? "\u2022";
              toast(
                `${icon} ${next.company_name} \u2013 ${next.job_title} is now ${next.status}`
              );
            }
            knownStatus.current.set(next.id, next.status);
          } else if (payload.eventType === "INSERT") {
            const row = payload.new as Application;
            knownStatus.current.set(row.id, row.status);
          } else if (payload.eventType === "DELETE") {
            const row = payload.old as Partial<Application>;
            if (row.id) knownStatus.current.delete(row.id);
          }

          router.refresh();
        }
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [userId, router]);

  return null;
}
