import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

const enquirySchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
    email: z.string().trim().email("Enter a valid work email address").max(160),
    division: z.enum(["holdings", "systems", "growth"]),
    message: z
      .string()
      .trim()
      .min(10, "Please share at least 10 characters about your scope")
      .max(2500),
    sourcePage: z.string().trim().max(120).optional(),
    companyWebsite: z.string().max(0).optional(), // Honeypot
  })
  .strict();

const DIVISION_LABELS: Record<string, string> = {
  holdings: "01 — Ruhvion Holdings",
  systems: "02 — SaaS, AI & Automation",
  growth: "03 — Media, Marketing, SEO & AEO",
};

export async function POST(request: Request) {
  const traceId = crypto.randomUUID();

  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          type: `${SITE_CONFIG.url}/errors/validation`,
          title: "Validation Error",
          status: 400,
          trace_id: traceId,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, division, message, sourcePage } = parsed.data;
    const divisionLabel = DIVISION_LABELS[division] ?? division;
    const timestamp = new Date().toISOString();

    // Persist durable enquiry record locally (data/enquiries.jsonl)
    const dataDir = path.join(process.cwd(), "data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(
      path.join(dataDir, "enquiries.jsonl"),
      JSON.stringify({
        trace_id: traceId,
        timestamp,
        name,
        email,
        division,
        sourcePage: sourcePage ?? "unknown",
        message,
      }) + "\n",
      "utf8"
    );

    // Dispatch email via Resend if configured
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.ENQUIRY_TO_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@ruhvion.com";
    const fromEmail = process.env.ENQUIRY_FROM_EMAIL || "RUHVION Desk <onboarding@resend.dev>";

    let mailDispatched = false;
    if (resendKey) {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `[RUHVION Enquiry] ${divisionLabel} — ${name}`,
        text: [
          `Trace ID: ${traceId}`,
          `Timestamp: ${timestamp}`,
          `Division: ${divisionLabel}`,
          `Source Page: ${sourcePage ?? "Website"}`,
          `Name: ${name}`,
          `Email: ${email}`,
          "",
          "Brief:",
          message,
        ].join("\n"),
      });
      mailDispatched = true;
    }

    console.info(
      JSON.stringify({
        timestamp,
        level: "info",
        trace_id: traceId,
        service: "enquiry-api",
        message: "Enquiry recorded",
        context: { division, mailDispatched, sourcePage },
      })
    );

    return NextResponse.json(
      {
        ok: true,
        trace_id: traceId,
        division: divisionLabel,
        mailDispatched,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level: "error",
        trace_id: traceId,
        service: "enquiry-api",
        message: "Enquiry processing failed",
        error: error instanceof Error ? error.message : "Unknown error",
      })
    );

    return NextResponse.json(
      {
        type: `${SITE_CONFIG.url}/errors/internal`,
        title: "Unable to process enquiry",
        status: 500,
        trace_id: traceId,
      },
      { status: 500 }
    );
  }
}
