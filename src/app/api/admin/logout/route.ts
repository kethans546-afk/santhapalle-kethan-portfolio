import { NextResponse } from "next/server";
import { getAdminCookieOptions } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST() {
  const response = NextResponse.json({ authenticated: false }, { status: 200 });
  response.cookies.set({
    ...getAdminCookieOptions(0),
    value: "",
  });
  return response;
}
