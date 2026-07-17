import type { Tables } from "@/lib/database.types";

export const APPLICATION_STATUSES = [
  "Applied",
  "Interviewing",
  "Offer Received",
  "Rejected",
  "Accepted",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export type Application = Tables<"applications">;

export const STATUS_STYLES: Record<
  ApplicationStatus,
  { badge: string; dot: string }
> = {
  Applied: {
    badge: "bg-blue-50 text-blue-700 ring-blue-600/20",
    dot: "bg-blue-500",
  },
  Interviewing: {
    badge: "bg-yellow-50 text-yellow-800 ring-yellow-600/20",
    dot: "bg-yellow-500",
  },
  "Offer Received": {
    badge: "bg-green-50 text-green-700 ring-green-600/20",
    dot: "bg-green-500",
  },
  Rejected: {
    badge: "bg-red-50 text-red-700 ring-red-600/20",
    dot: "bg-red-500",
  },
  Accepted: {
    badge: "bg-purple-50 text-purple-700 ring-purple-600/20",
    dot: "bg-purple-500",
  },
};

export function isApplicationStatus(value: string): value is ApplicationStatus {
  return (APPLICATION_STATUSES as readonly string[]).includes(value);
}
