import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { PLACES } from "../../../lib/places";
import { SITE_CONFIG } from "../../../lib/ruhvion-data";

const titles = new Map(PLACES.map((place) => [place.key, place.title]));
const known = (keys: string[]) => keys.filter((key) => titles.has(key)).map((key) => titles.get(key));

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  whatsapp: z.string().trim().max(40).optional(),
  services: z.array(z.string().max(20)).max(20).default([]),
  when: z.string().trim().max(60).default(""),
  message: z.string().trim().max(2000).default(""),
  likes: z.array(z.string().max(20)).max(40).default([]),
  sourcePage: z.string().trim().max(120).optional(),
  companyWebsite: z.string().max(200).optional(), // Hidden field that only robots fill in
});

const problem = (status: number, code: string, detail: string) =>
  NextResponse.json({ ok: false, code, detail }, { status });

export async function POST(request: Request) {
  const id = crypto.randomUUID();
  const parsed = enquirySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return problem(400, "invalid", "Please check your name and email address.");

  const enquiry = parsed.data;
  if (enquiry.companyWebsite) return problem(400, "invalid", "Please leave the hidden field empty.");

  // Without the mail settings nothing is sent, and the visitor is told so.
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!key || !from) return problem(503, "not_connected", "The enquiry form is not connected yet.");

  const services = known(enquiry.services).join(", ") || "Not sure yet";
  const { error } = await new Resend(key).emails
    .send({
      from,
      to: [process.env.ENQUIRY_TO_EMAIL || SITE_CONFIG.contactEmail],
      replyTo: enquiry.email,
      subject: `Website enquiry from ${enquiry.name.replace(/[\r\n]+/g, " ")}`,
      text: [
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        enquiry.whatsapp && `WhatsApp: ${enquiry.whatsapp}`,
        `Interested in: ${services}`,
        `When: ${enquiry.when || "Not said"}`,
        enquiry.likes.length > 0 && `Liked: ${known(enquiry.likes).join(", ")}`,
        enquiry.message && `\nMessage:\n${enquiry.message}`,
        `\nSent from: ${enquiry.sourcePage ?? "the website"}\nReference: ${id}`,
      ]
        .filter(Boolean)
        .join("\n"),
    })
    .catch((reason: unknown) => ({ error: { name: reason instanceof Error ? reason.name : "unknown" } }));

  if (error) {
    console.error(JSON.stringify({ level: "error", service: "enquiry", id, error: error.name }));
    return problem(502, "not_delivered", "Your enquiry could not be sent just now.");
  }
  return NextResponse.json({ ok: true, id }, { status: 201 });
}
