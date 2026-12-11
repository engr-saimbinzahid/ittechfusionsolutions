"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
export type InquiryMode = "contact" | "quote" | "career";
const interests = [
  "General inquiry",
  "Academy enrollment",
  "Technical workshops",
  "Partnerships",
];
const services = [
  "Software development",
  "Cybersecurity",
  "Cloud & DevOps",
  "AI & automation",
  "E-commerce",
  "Data analytics",
  "Other",
];
export function InquiryForm({
  mode,
  role,
}: {
  mode: InquiryMode;
  role?: string;
}) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(
      Array.from(new FormData(form), ([k, v]) => [k, String(v).trim()]),
    );
    const target = role || values.interest_target;
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          interest_target: target,
          inquiry_type:
            mode === "career"
              ? "Career Application"
              : mode === "quote"
                ? "Project Quote Request"
                : target,
          service_required: mode === "quote" ? target : undefined,
          project_description: mode === "quote" ? values.message : undefined,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (response.status === 422 && typeof result.error === "string") {
        setStatus(result.error);
        return;
      }
      if (!response.ok || result.success !== true) throw new Error();
      setStatus(
        mode === "career"
          ? "Your application has been received."
          : "Your inquiry has been received.",
      );
      form.reset();
    } catch {
      setStatus(
        "Delivery could not be confirmed. Please try again or email info@ittechfusionsolutions.com.",
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <form className="fusion-form" onSubmit={submit}>
      <label className="spam-trap" aria-hidden="true">
        Leave blank
        <input name="honeypot" tabIndex={-1} autoComplete="off" />
      </label>
      <label>
        Full name
        <input
          name="full_name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={120}
        />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Phone or WhatsApp
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          minLength={6}
          maxLength={30}
        />
      </label>
      {mode === "quote" && (
        <label>
          Company (optional)
          <input
            name="company_name"
            autoComplete="organization"
            maxLength={160}
          />
        </label>
      )}
      {mode !== "career" && (
        <label>
          {mode === "quote" ? "Service required" : "Inquiry topic"}
          <select name="interest_target" required defaultValue="">
            <option disabled value="">
              Select an option
            </option>
            {(mode === "quote" ? services : interests).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      )}
      {mode === "quote" && (
        <>
          <label>
            Budget (optional)
            <input
              name="project_budget"
              placeholder="Estimated amount"
              maxLength={80}
            />
          </label>
          <label>
            Budget currency
            <select name="budget_currency" defaultValue="PKR">
              <option>PKR</option>
              <option>USD</option>
              <option>GBP</option>
              <option>EUR</option>
            </select>
          </label>
          <label>
            Target date (optional)
            <input name="expected_deadline" type="date" />
          </label>
        </>
      )}
      {mode === "career" && (
        <label>
          Shareable CV link
          <input
            name="file_attachment_url"
            type="url"
            required
            pattern="https://.+"
            placeholder="https://"
            maxLength={2000}
          />
        </label>
      )}
      <label className="wide">
        {mode === "quote"
          ? "Project brief"
          : mode === "career"
            ? "Experience and availability"
            : "Message"}
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={6000}
          rows={5}
        />
      </label>
      <div className="wide">
        <p className="form-note">
          See how we handle your details in our{" "}
          <Link href="/privacy-policy">privacy policy</Link>.
        </p>
        <button className="fusion-button" disabled={pending}>
          {pending
            ? "Sending…"
            : mode === "career"
              ? "Submit application"
              : mode === "quote"
                ? "Request a quote"
                : "Send message"}{" "}
          <span aria-hidden="true">↗</span>
        </button>
        <p role="status">{status}</p>
      </div>
    </form>
  );
}
