"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

type FieldErrors = Partial<Record<"name" | "email" | "message" | "topic", string[]>>;

const fieldClass = "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/15";
const labelClass = "block text-xs font-semibold tracking-wide text-foreground";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    const firstInvalidField = (["name", "email", "topic", "message"] as const)
      .find((field) => Boolean(errors[field]));
    if (firstInvalidField) {
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
    }
  }, [errors]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");
    setErrors({});

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json() as { message?: string; errors?: FieldErrors };
      if (!response.ok) {
        setStatus("error");
        setFeedback(result.message ?? "Something went wrong. Please try again.");
        setErrors(result.errors ?? {});
        return;
      }
      setStatus("success");
      setFeedback(result.message ?? "Your message has been sent.");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback("We couldn't connect. Please try again or contact us on LinkedIn.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate aria-busy={status === "sending"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="contact-name">Your name</label>
          <input className={fieldClass} id="contact-name" name="name" autoComplete="name" placeholder="Jane Smith" required minLength={2} maxLength={80} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
          {errors.name?.[0] ? <p id="contact-name-error" className="mt-1.5 text-xs text-red-700">{errors.name[0]}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="contact-email">Work email</label>
          <input className={fieldClass} id="contact-email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" required maxLength={254} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
          {errors.email?.[0] ? <p id="contact-email-error" className="mt-1.5 text-xs text-red-700">{errors.email[0]}</p> : null}
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="contact-company">Company <span className="font-normal text-muted">(optional)</span></label>
        <input className={fieldClass} id="contact-company" name="company" autoComplete="organization" placeholder="Your organisation" maxLength={120} />
      </div>
      <div>
        <label className={labelClass} htmlFor="contact-topic">What would you like to discuss?</label>
        <select className={fieldClass} id="contact-topic" name="topic" defaultValue="software" required aria-invalid={Boolean(errors.topic)} aria-describedby={errors.topic ? "contact-topic-error" : undefined}>
          <option value="software">Software engineering</option>
          <option value="ai">Applied AI</option>
          <option value="product">Digital product development</option>
          <option value="partnership">Partnership</option>
          <option value="other">Something else</option>
        </select>
        {errors.topic?.[0] ? <p id="contact-topic-error" className="mt-1.5 text-xs text-red-700">{errors.topic[0]}</p> : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="contact-message">A little about your project</label>
        <textarea className={fieldClass} id="contact-message" name="message" rows={5} placeholder="What are you building, improving or trying to solve?" required minLength={20} maxLength={4000} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
        {errors.message?.[0] ? <p id="contact-message-error" className="mt-1.5 text-xs text-red-700">{errors.message[0]}</p> : null}
      </div>
      <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-dark px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">
          {status === "sending" ? <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Sending…</> : <>Send enquiry <ArrowUpRight size={16} aria-hidden="true" /></>}
        </button>
        <p className="text-[11px] leading-5 text-muted">Your details are used only to respond to this enquiry.</p>
      </div>
      <p role={status === "error" ? "alert" : "status"} aria-live={status === "error" ? "assertive" : "polite"} className={`min-h-5 text-sm ${status === "success" ? "text-brand" : status === "error" ? "text-red-700" : "text-muted"}`}>{feedback}</p>
    </form>
  );
}
