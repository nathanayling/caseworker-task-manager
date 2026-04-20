import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { updateTaskStatusSchema } from "@/lib/validation/task";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await request.json();

    const parsed = updateTaskStatusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        status: parsed.data.status,
      },
    });

    return NextResponse.json(updatedTask);
  } catch {
    return NextResponse.json(
      { error: "Failed to update task status" },
      { status: 500 }
    );
  }
}