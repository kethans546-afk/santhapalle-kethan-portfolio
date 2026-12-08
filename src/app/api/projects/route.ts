import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { handleApiError, jsonError } from "@/lib/api-utils";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { projectInputSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category")?.trim();
    const featuredParam = searchParams.get("featured");
    const includeAll = searchParams.get("all") === "true";

    const isAdmin = includeAll ? await isAdminAuthenticated() : false;

    const where: {
      published?: boolean;
      category?: string;
      featured?: boolean;
    } = {};

    if (!isAdmin) {
      where.published = true;
    }
    if (category && category !== "All") {
      where.category = category;
    }
    if (featuredParam === "true") {
      where.featured = true;
    }

    const projects = await prisma.project.findMany({
      where,
      orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({ projects }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return jsonError("Unauthorized", 401);
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return jsonError("Invalid JSON request body.", 400);
    }

    const data = projectInputSchema.parse(body);

    const created = await prisma.project.create({
      data,
    });

    revalidatePath("/");
    revalidatePath(`/projects/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ project: created }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
