import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { handleApiError, jsonError } from "@/lib/api-utils";
import { prisma } from "@/lib/prisma";
import { checkContactRateLimit, extractClientIp, hashIp } from "@/lib/rate-limit";
import { contactInputSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return jsonError("Invalid JSON request body.", 400);
    }

    const parsed = contactInputSchema.parse(body);

    // Honeypot check: silently succeed without saving or emailing
    if (parsed.website && parsed.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, message: "Thank you for reaching out." },
        { status: 200 }
      );
    }

    const ip = extractClientIp(request.headers);
    const ipHash = hashIp(ip);
    const rate = await checkContactRateLimit(ipHash);

    if (!rate.allowed) {
      return jsonError(
        "Rate limit exceeded (max 3 messages per hour). Please try again later.",
        429
      );
    }

    const savedMessage = await prisma.message.create({
      data: {
        name: parsed.name,
        email: parsed.email,
        message: parsed.message,
        ipHash,
      },
    });

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

    if (!apiKey || !toEmail) {
      return NextResponse.json(
        {
          saved: true,
          id: savedMessage.id,
          error:
            "Your message was saved to the database, but email delivery is not configured yet. Please reach out directly by email.",
        },
        { status: 502 }
      );
    }

    try {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: parsed.email,
        subject: `Portfolio inquiry from ${parsed.name}`,
        text: `Name: ${parsed.name}\nEmail: ${parsed.email}\n\nMessage:\n${parsed.message}`,
      });

      if (error) {
        console.error("Resend email delivery error:", error);
        return NextResponse.json(
          {
            saved: true,
            id: savedMessage.id,
            error:
              "Your message was saved, but email notification failed to send. I will still see it in the database.",
          },
          { status: 502 }
        );
      }
    } catch (emailErr) {
      console.error("Resend send exception:", emailErr);
      return NextResponse.json(
        {
          saved: true,
          id: savedMessage.id,
          error:
            "Your message was saved, but email notification failed to send. I will still see it in the database.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        saved: true,
        id: savedMessage.id,
        message: "Thanks! Your message was sent and saved.",
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
