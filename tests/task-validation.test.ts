import { describe, expect, it } from "vitest";
import { createTaskSchema } from "@/lib/validation/task";

describe("createTaskSchema", () => {
  it("accepts valid task data", () => {
    const result = createTaskSchema.safeParse({
      title: "Review case documents",
      description: "Check supporting evidence",
      status: "TODO",
      dueDate: new Date().toISOString(),
    });

    expect(result.success).toBe(true);
  });

  it("rejects empty title", () => {
    const result = createTaskSchema.safeParse({
      title: "",
      description: "",
      status: "TODO",
      dueDate: new Date().toISOString(),
    });

    expect(result.success).toBe(false);
  });

  it("rejects invalid status", () => {
    const result = createTaskSchema.safeParse({
      title: "Test task",
      description: "",
      status: "INVALID",
      dueDate: new Date().toISOString(),
    });

    expect(result.success).toBe(false);
  });
});