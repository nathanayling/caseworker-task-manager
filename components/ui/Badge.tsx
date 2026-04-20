import { TaskStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Badge({ status }: { status: TaskStatus }) {
  const styles = {
    TODO: "bg-slate-100 text-slate-700",
    IN_PROGRESS: "bg-amber-100 text-amber-700",
    DONE: "bg-emerald-100 text-emerald-700",
  };

  const labels = {
    TODO: "To Do",
    IN_PROGRESS: "In Progress",
    DONE: "Done",
  };

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-medium",
        styles[status]
      )}
    >
      {labels[status]}
    </span>
  );
}