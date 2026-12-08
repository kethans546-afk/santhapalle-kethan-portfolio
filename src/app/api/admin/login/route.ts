import { NextRequest, NextResponse } from "next/server";
import { handleApiError, jsonError } from "@/lib/api-utils";
import {
  createAdminSessionToken,
  getAdminCookieOptions,
  verifyPasscode,
} from "@/lib/auth";
import { adminLoginSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    if (!process.env.ADMIN_PASSCODE) {
      return jsonError("Admin authentication is not configured on this server.", 503);
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return jsonError("Invalid JSON request body.", 400);
    }

    const { passcode } = adminLoginSchema.parse(body);

    if (!verifyPasscode(passcode)) {
      return jsonError("Invalid passcode.", 401);
    }

    const token = createAdminSessionToken();
    const response = NextResponse.json({ authenticated: true }, { status: 200 });
    response.cookies.set({
      ...getAdminCookieOptions(),
      value: token,
    });
    return response;
  } catch (error) {
    return handleApiError(error);
  }
}
