import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function jsonError(message: string, status: number, details?: Record<string, string[]>) {
  return NextResponse.json(
    details ? { error: message, details } : { error: message },
    { status }
  );
}

export function handleApiError(error: unknown) {
  if (error instanceof ZodError) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of error.issues) {
      const key = issue.path.join(".") || "root";
      if (!fieldErrors[key]) fieldErrors[key] = [];
      fieldErrors[key].push(issue.message);
    }
    return jsonError("Validation failed", 400, fieldErrors);
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return jsonError("A record with that unique value already exists.", 409);
    }
    if (error.code === "P2025") {
      return jsonError("Record not found.", 404);
    }
  }

  console.error("API error:", error);
  return jsonError("An unexpected server error occurred.", 500);
}
