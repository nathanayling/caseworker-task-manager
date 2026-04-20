"use client";

import { useState } from "react";
import { Trash2, CalendarDays } from "lucide-react";
import { Task, TaskStatus } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

type TaskCardProps = {
  task: Task;
  onTaskUpdated: () => void;
};

export default function TaskCard({ task, onTaskUpdated }: TaskCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [actionError, setActionError] = useState("");

  async function handleDelete() {
    setActionError("");
    setIsDeleting(true);

    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      onTaskUpdated();
    } catch {
      setActionError("Unable to delete task.");
    } finally {
      setIsDeleting(false);
    }
  }

  async function handleStatusChange(status: TaskStatus) {
    setActionError("");
    setIsUpdatingStatus(true);

    try {
      const response = await fetch(`/api/tasks/${task.id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error("Failed to update task status");
      }

      onTaskUpdated();
    } catch {
      setActionError("Unable to update task status.");
    } finally {
      setIsUpdatingStatus(false);
    }
  }

  const isOverdue =
    new Date(task.dueDate).getTime() < Date.now() && task.status !== "DONE";

  return (
    <Card className="p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
            <Badge status={task.status} />
          </div>

          {task.description ? (
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              {task.description}
            </p>
          ) : (
            <p className="text-sm text-slate-400">No description provided.</p>
          )}

          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <CalendarDays className="h-4 w-4" />
            <span>{formatDate(task.dueDate)}</span>
            {isOverdue ? (
              <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
                Overdue
              </span>
            ) : null}
          </div>

          {actionError ? (
            <p className="text-sm text-red-600">{actionError}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:w-48">
          <label htmlFor={`status-${task.id}`} className="sr-only">
            Update task status
          </label>
          <select
            id={`status-${task.id}`}
            value={task.status}
            disabled={isUpdatingStatus || isDeleting}
            onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>

          <Button
            variant="danger"
            onClick={handleDelete}
            disabled={isDeleting || isUpdatingStatus}
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </Card>
  );
}