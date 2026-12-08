import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { handleApiError, jsonError } from "@/lib/api-utils";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { projectPatchSchema } from "@/lib/validation";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { slug } = await context.params;
    const isAdmin = await isAdminAuthenticated();

    const project = await prisma.project.findFirst({
      where: isAdmin
        ? { OR: [{ slug }, { id: slug }] }
        : { slug, published: true },
    });

    if (!project) {
      return jsonError("Project not found.", 404);
    }

    return NextResponse.json({ project }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return jsonError("Unauthorized", 401);
    }

    const { slug: id } = await context.params;
    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      return jsonError("Project not found.", 404);
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return jsonError("Invalid JSON request body.", 400);
    }

    const data = projectPatchSchema.parse(body);

    const updated = await prisma.project.update({
      where: { id },
      data,
    });

    revalidatePath("/");
    revalidatePath(`/projects/${existing.slug}`);
    revalidatePath(`/projects/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ project: updated }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return jsonError("Unauthorized", 401);
    }

    const { slug: id } = await context.params;
    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      return jsonError("Project not found.", 404);
    }

    await prisma.project.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath(`/projects/${existing.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
