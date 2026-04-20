"use client";

import { useState } from "react";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

export default function HomePage() {
  const [refreshKey, setRefreshKey] = useState(0);

  function refreshTasks() {
    setRefreshKey((prev) => prev + 1);
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <p className="mb-3 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-600">
            HMCTS Technical Challenge
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Caseworker Task Manager
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            A simple task management system for creating, tracking, updating,
            and deleting caseworker tasks through a clean interface and REST API.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <TaskForm onTaskCreated={refreshTasks} />
        </div>

        <div className="space-y-5">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Tasks</h2>
            <p className="mt-1 text-sm text-slate-500">
              View, filter, and manage all existing tasks.
            </p>
          </div>

          <TaskList refreshKey={refreshKey} />
        </div>
      </section>
    </main>
  );
}