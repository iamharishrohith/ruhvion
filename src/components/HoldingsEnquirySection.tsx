"use client";

import React, { useState } from "react";
import {
  Mail,
  MessageCircle,
  Check,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { DIVISIONS, SITE_CONFIG, type DivisionId } from "@/lib/ruhvion-data";
import { RUHVION_EASE, Reveal } from "./MotionPrimitives";

export function HoldingsEnquirySection() {
  const sourcePage = "/holdings";
  const [waDivision, setWaDivision] = useState<DivisionId>("holdings");
  const [waNote, setWaNote] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mailDivision, setMailDivision] = useState<DivisionId>("holdings");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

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
      className="scroll-mt-24 border-t hairline-border bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
        <Reveal className="max-w-2xl space-y-3" y={18} duration={0.48}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
            04 · Partnerships &amp; Enquiry
          </p>
          <h2
            id="enquire-heading"
            className="text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-ink sm:text-4xl"
          >
            Start a strategic conversation.
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
            For commercial partnerships, strategic discussions and group-level
            enquiries, connect with RUHVION.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* WhatsApp Direct Desk */}
          <Reveal className="lg:col-span-5" y={18} duration={0.48}>
            <div className="flex h-full flex-col justify-between rounded-2xl border hairline-border bg-gallery p-5 transition-[border-color] duration-200 hover:border-ink/25 sm:p-8">
              <div className="space-y-5">
                <div className="flex items-center gap-2.5 text-lg font-semibold text-ink">
                  <MessageCircle
                    className="h-5 w-5 text-whatsapp"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <span>WhatsApp Direct</span>
                </div>

                <p className="text-base leading-relaxed text-ink-secondary">
                  Select a division and optional context to open a direct
                  conversation.
                </p>

                <div className="space-y-4 pt-1">
                  <div className="space-y-2">
                    <label
                      htmlFor={`wa-division-${sourcePage}`}
                      className="block text-sm font-medium text-ink-secondary"
                    >
                      Select division
                    </label>
                    <select
                      id={`wa-division-${sourcePage}`}
                      value={waDivision}
                      onChange={(e) =>
                        setWaDivision(e.target.value as DivisionId)
                      }
                      className="field-interactive min-h-12 w-full rounded-xl border hairline-border bg-paper px-3.5 text-base text-ink focus:border-brass focus:outline-none sm:px-4"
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
                      className="block text-sm font-medium text-ink-secondary"
                    >
                      Optional note
                    </label>
                    <input
                      id={`wa-note-${sourcePage}`}
                      type="text"
                      value={waNote}
                      onChange={(e) => setWaNote(e.target.value)}
                      placeholder="e.g. Partnership discussion"
                      className="field-interactive min-h-12 w-full rounded-xl border hairline-border bg-paper px-3.5 text-base text-ink placeholder:text-ink-muted focus:border-brass focus:outline-none sm:px-4"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t hairline-border pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-base font-medium text-gallery hover:bg-action-whatsapp-hover"
                >
                  Open WhatsApp Enquiry
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </a>
                <p className="text-center text-sm text-ink-muted">
                  Typical response: {SITE_CONFIG.responseSla}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Direct Email Enquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7" y={18} duration={0.48}>
            <div className="h-full rounded-2xl border hairline-border bg-gallery p-5 transition-[border-color] duration-200 hover:border-ink/25 sm:p-8">
              <div className="mb-6 flex items-center gap-2.5 text-lg font-semibold text-ink">
                <Mail
                  className="h-5 w-5 text-brass"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>Email Brief</span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: RUHVION_EASE }}
                    className="space-y-3 rounded-xl bg-paper p-6"
                  >
                    <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp">
                      <Check className="h-4 w-4" strokeWidth={2} />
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
                      className="tactile-press mt-2 inline-flex min-h-11 cursor-pointer items-center rounded-full border hairline-border bg-gallery px-5 text-sm font-medium text-ink hover:border-ink/35"
                    >
                      Send another brief
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: RUHVION_EASE }}
                    onSubmit={handleMailSubmit}
                    className="space-y-4"
                    noValidate
                  >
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
                          className="mb-2 block text-sm font-medium text-ink-secondary"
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
                          className="field-interactive min-h-12 w-full rounded-xl border hairline-border bg-paper px-3.5 text-base text-ink placeholder:text-ink-muted focus:border-brass focus:outline-none sm:px-4"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`mail-email-${sourcePage}`}
                          className="mb-2 block text-sm font-medium text-ink-secondary"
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
                          className="field-interactive min-h-12 w-full rounded-xl border hairline-border bg-paper px-3.5 text-base text-ink placeholder:text-ink-muted focus:border-brass focus:outline-none sm:px-4"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`mail-division-${sourcePage}`}
                        className="mb-2 block text-sm font-medium text-ink-secondary"
                      >
                        Division
                      </label>
                      <select
                        id={`mail-division-${sourcePage}`}
                        value={mailDivision}
                        onChange={(e) =>
                          setMailDivision(e.target.value as DivisionId)
                        }
                        className="field-interactive min-h-12 w-full rounded-xl border hairline-border bg-paper px-3.5 text-base text-ink focus:border-brass focus:outline-none sm:px-4"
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
                        className="mb-2 block text-sm font-medium text-ink-secondary"
                      >
                        Enquiry brief
                      </label>
                      <textarea
                        id={`mail-message-${sourcePage}`}
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your objectives, partnership scope, or discussion focus..."
                        className="field-interactive w-full resize-none rounded-xl border hairline-border bg-paper px-3.5 py-3 text-base text-ink placeholder:text-ink-muted focus:border-brass focus:outline-none sm:px-4"
                      />
                    </div>

                    <AnimatePresence>
                      {status === "error" && (
                        <motion.div
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: RUHVION_EASE }}
                          className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          <span>{errorMsg}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="tactile-press inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-7 text-base font-medium text-gallery hover:opacity-90 disabled:opacity-60 sm:w-auto"
                      >
                        {status === "submitting"
                          ? "Sending Brief..."
                          : "Send Mail Enquiry"}
                      </button>

                      <a
                        href={mailtoFallback}
                        className="text-center font-mono text-xs text-ink-muted underline underline-offset-4 transition-colors duration-200 hover:text-ink sm:text-right"
                      >
                        Or email {SITE_CONFIG.contactEmail}
                      </a>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
