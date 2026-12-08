import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/api-utils";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: [{ group: "asc" }, { order: "asc" }],
    });
    return NextResponse.json({ skills }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
