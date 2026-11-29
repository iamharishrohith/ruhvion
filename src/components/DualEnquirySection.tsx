"use client";

import React, { useState } from "react";
import {
  Mail,
  MessageCircle,
  Check,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import { DIVISIONS, SITE_CONFIG, type DivisionId } from "@/lib/ruhvion-data";

interface DualEnquirySectionProps {
  defaultDivision?: DivisionId;
  sourcePage: string;
  showEmailEnquiry?: boolean;
}

export function DualEnquirySection({
  defaultDivision = "holdings",
  sourcePage,
  showEmailEnquiry = false,
}: DualEnquirySectionProps) {
  const [waDivision, setWaDivision] = useState<DivisionId>(defaultDivision);
  const [waNote, setWaNote] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mailDivision, setMailDivision] = useState<DivisionId>(defaultDivision);
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // Honeypot

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [traceId, setTraceId] = useState("");

  const selectedWaLabel =
    DIVISIONS.find((d) => d.id === waDivision)?.name ?? "RUHVION";

  const whatsappText = encodeURIComponent(
    `Hello RUHVION, I am enquiring regarding ${selectedWaLabel} (from ${sourcePage}).${
      waNote.trim() ? ` Context: ${waNote.trim()}` : ""
    }`
  );
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`;

  const mailtoFallback = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[RUHVION Enquiry] ${
      DIVISIONS.find((d) => d.id === mailDivision)?.name ?? "General"
    }`
  )}`;

  async function handleMailSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          division: mailDivision,
          message,
          sourcePage,
          companyWebsite,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(
          data?.detail ||
            "Please check your name, email, and project brief (minimum 10 characters)."
        );
        return;
      }

      setStatus("success");
      setTraceId(data.trace_id ?? "");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network issue. You can use the direct email link below.");
    }
  }

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl space-y-8 px-5 sm:px-8 sm:space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2
            id="enquire-heading"
            className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
          >
            Let’s talk about the work
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-ink-secondary">
            {showEmailEnquiry
              ? "Choose WhatsApp for a quick message or send a detailed email enquiry."
              : "Choose a division and start a direct WhatsApp conversation."}
          </p>
        </div>

        <div className="space-y-6">
          {/* Channel 1: WhatsApp Direct Desk */}
          <div className="rounded-2xl border hairline-border bg-gallery p-6 sm:p-9">
            <div className="max-w-3xl space-y-5">
              <div>
                <span className="inline-flex items-center gap-2 text-lg font-medium text-ink">
                  <MessageCircle
                    className="w-4 h-4 text-whatsapp"
                    strokeWidth={1.5}
                  />
                  WhatsApp
                </span>
              </div>

              <p className="text-base leading-relaxed text-ink-secondary">
                Choose a division and we’ll prefill the message with the right
                context.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor={`wa-division-${sourcePage}`}
                    className="block text-sm text-ink-secondary"
                  >
                    Select division
                  </label>
                  <select
                    id={`wa-division-${sourcePage}`}
                    value={waDivision}
                    onChange={(e) => setWaDivision(e.target.value as DivisionId)}
                    className="min-h-12 w-full rounded-xl border hairline-border bg-paper px-4 text-base text-ink focus:border-brass focus:outline-none"
                  >
                    {DIVISIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor={`wa-note-${sourcePage}`}
                    className="block text-sm text-ink-secondary"
                  >
                    Optional note
                  </label>
                  <input
                    id={`wa-note-${sourcePage}`}
                    type="text"
                    value={waNote}
                    onChange={(e) => setWaNote(e.target.value)}
                    placeholder="e.g. SaaS build timeline or AEO audit"
                    className="min-h-12 w-full rounded-xl border hairline-border bg-paper px-4 text-base text-ink placeholder:text-ink-muted focus:border-brass focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t hairline-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-7 text-base font-medium text-gallery hover:bg-action-whatsapp-hover"
              >
                Open WhatsApp Enquiry
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <p className="text-sm text-ink-muted">
                Typical response: {SITE_CONFIG.responseSla}
              </p>
            </div>
          </div>

          {showEmailEnquiry && (
          <div className="rounded-2xl border hairline-border bg-gallery p-6 sm:p-9">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 text-lg font-medium text-ink">
                <Mail className="w-4 h-4 text-brass" strokeWidth={1.5} />
                Email
              </span>
            </div>

            {status === "success" ? (
              <div className="space-y-3 bg-paper p-6">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp">
                  <Check className="w-4 h-4" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-medium text-ink">
                  Enquiry received
                </h3>
                <p className="text-base text-ink-secondary">
                  Thank you. Our team will respond within business hours.
                </p>
                {traceId && (
                  <p className="font-mono text-xs text-ink-muted">
                    Reference: {traceId}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="tactile-press mt-2 inline-flex min-h-11 items-center rounded-full border hairline-border bg-gallery px-5 text-sm font-medium text-ink cursor-pointer"
                >
                  Send another brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleMailSubmit} className="space-y-4" noValidate>
                {/* Honeypot */}
                <input
                  type="text"
                  name="companyWebsite"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`mail-name-${sourcePage}`}
                      className="mb-2 block text-sm text-ink-secondary"
                    >
                      Full name
                    </label>
                    <input
                      id={`mail-name-${sourcePage}`}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="min-h-12 w-full rounded-xl border hairline-border bg-paper px-4 text-base text-ink placeholder:text-ink-muted focus:border-brass focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`mail-email-${sourcePage}`}
                      className="mb-2 block text-sm text-ink-secondary"
                    >
                      Work email
                    </label>
                    <input
                      id={`mail-email-${sourcePage}`}
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="min-h-12 w-full rounded-xl border hairline-border bg-paper px-4 text-base text-ink placeholder:text-ink-muted focus:border-brass focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`mail-division-${sourcePage}`}
                    className="mb-2 block text-sm text-ink-secondary"
                  >
                    Division
                  </label>
                  <select
                    id={`mail-division-${sourcePage}`}
                    value={mailDivision}
                    onChange={(e) =>
                      setMailDivision(e.target.value as DivisionId)
                    }
                    className="min-h-12 w-full rounded-xl border hairline-border bg-paper px-4 text-base text-ink focus:border-brass focus:outline-none"
                  >
                    {DIVISIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`mail-message-${sourcePage}`}
                    className="mb-2 block text-sm text-ink-secondary"
                  >
                    Project brief
                  </label>
                  <textarea
                    id={`mail-message-${sourcePage}`}
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your objectives, timeline, or partnership scope..."
                    className="w-full rounded-xl border hairline-border bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted focus:border-brass focus:outline-none resize-none"
                  />
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="tactile-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-base font-medium text-gallery hover:opacity-90 disabled:opacity-60 cursor-pointer"
                  >
                    {status === "submitting"
                      ? "Sending Brief..."
                      : "Send Mail Enquiry"}
                  </button>

                  {sourcePage !== "/contact" && (
                    <a
                      href={mailtoFallback}
                      className="text-xs font-mono text-ink-muted hover:text-ink underline underline-offset-4"
                    >
                      Or email {SITE_CONFIG.contactEmail}
                    </a>
                  )}
                </div>
              </form>
            )}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
