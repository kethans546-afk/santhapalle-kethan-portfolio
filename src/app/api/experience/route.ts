import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/api-utils";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    const experience = await prisma.experience.findMany({
      orderBy: [{ order: "asc" }],
    });
    return NextResponse.json({ experience }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
