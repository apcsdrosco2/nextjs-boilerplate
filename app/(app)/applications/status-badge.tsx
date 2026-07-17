import { STATUS_STYLES, isApplicationStatus } from "@/lib/applications";

export function StatusBadge({ status }: { status: string }) {
  const style = isApplicationStatus(status)
    ? STATUS_STYLES[status]
    : { badge: "bg-pink-100 text-rose-700 ring-pink-500/20", dot: "bg-pink-500" };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {status}
    </span>
  );
}
