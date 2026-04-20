import { z } from "zod";

export const taskStatusEnum = z.enum(["TODO", "IN_PROGRESS", "DONE"]);

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100, "Title must be 100 characters or less"),
  description: z
    .string()
    .max(1000, "Description must be 1000 characters or less")
    .optional()
    .or(z.literal("")),
  status: taskStatusEnum,
  dueDate: z.string().min(1, "Due date is required"),
});

export const updateTaskStatusSchema = z.object({
  status: taskStatusEnum,
});