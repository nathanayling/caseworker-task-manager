import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import TaskForm from "@/components/TaskForm";

describe("TaskForm", () => {
  it("shows validation error when title is missing", async () => {
    render(<TaskForm onTaskCreated={vi.fn()} />);

    fireEvent.change(screen.getByLabelText(/due date/i), {
      target: { value: "2026-04-21T10:00" },
    });

    fireEvent.click(screen.getByRole("button", { name: /create task/i }));

    expect(await screen.findByText("Title is required")).toBeInTheDocument();
  });
});