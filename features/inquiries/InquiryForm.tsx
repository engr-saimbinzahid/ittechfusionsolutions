"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { formatPlanPrice, type QuotePlan } from "./plan-summary";
export type InquiryMode = "contact" | "quote" | "career";
const interests = [
  "General inquiry",
  "Academy enrollment",
  "Diploma enrollment",
  "Technical workshops",
  "Partnerships",
  "Affiliate partnership",
];
const services = [
  "Software development",
  "WordPress Development",
  "WooCommerce Development",
  "Shopify Development",
  "UK TikTok Management",
  "YouTube Growth Services",
  "Monthly Retainer Interest",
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
  initialPlan = "",
  initialTopic = "",
  initialMessage = "",
  plans = [],
}: {
  mode: InquiryMode;
  role?: string;
  initialPlan?: string;
  initialTopic?: string;
  initialMessage?: string;
  plans?: QuotePlan[];
}) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [planSlug, setPlanSlug] = useState(initialPlan);
  const initialService = initialPlan
    ? "Monthly Retainer Interest"
    : initialTopic;
  const [service, setService] = useState(initialService);
  const [delivered, setDelivered] = useState(false);
  const selected = plans.find((plan) => plan.slug === planSlug);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(
      Array.from(new FormData(form), ([k, v]) => [k, String(v).trim()]),
    );
    const target = role || values.interest_target;
    setPending(true);
    setDelivered(false);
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
      setDelivered(mode === "quote");
      form.reset();
      setPlanSlug(initialPlan);
      setService(initialService);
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
      {mode === "quote" && plans.length > 0 && (
        <>
          <label className="wide">
            Monthly support plan
            <select
              name="package_slug"
              value={planSlug}
              onChange={(event) => {
                const nextPlan = event.target.value;
                setPlanSlug(nextPlan);
                if (!service && nextPlan)
                  setService("Monthly Retainer Interest");
                if (!nextPlan && service === "Monthly Retainer Interest")
                  setService("");
              }}
            >
              <option value="">None — one-time project</option>
              {plans.map((plan) => (
                <option value={plan.slug} key={plan.slug}>
                  {plan.name}
                </option>
              ))}
            </select>
          </label>
          {selected && (
            <div className="quote-plan-note wide">
              <strong>
                {selected.name} plan · {formatPlanPrice(selected)}
              </strong>
              {!!selected.features?.length && (
                <details className="plan-features">
                  <summary>What’s included</summary>
                  <ul>
                    {selected.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          )}
        </>
      )}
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
          <select
            name="interest_target"
            required
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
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
            Country
            <select name="country" defaultValue="Pakistan" required>
              {[
                "Pakistan",
                "United Kingdom",
                "United States",
                "United Arab Emirates",
                "Saudi Arabia",
                "Canada",
                "Australia",
                "Germany",
                "International Other",
              ].map((country) => (
                <option key={country}>{country}</option>
              ))}
            </select>
          </label>
          <label>
            Existing website or store (optional)
            <input
              name="website_url"
              type="url"
              placeholder="https://"
              maxLength={2000}
            />
          </label>
          <label>
            Preferred contact method
            <select name="contact_method" defaultValue="WhatsApp">
              <option>WhatsApp</option>
              <option>Email</option>
              <option>Scheduled Video Call</option>
            </select>
          </label>
          <label>
            Specification or file link (optional)
            <input
              name="file_attachment_url"
              type="url"
              placeholder="https://"
              maxLength={2000}
            />
          </label>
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
          defaultValue={initialMessage}
          required
          minLength={10}
          maxLength={6000}
          rows={5}
        />
      </label>
      <div className="wide">
        {mode === "quote" ? (
          <div className="quote-consent form-note">
            <label>
              <input
                type="checkbox"
                name="privacy_consent"
                value="yes"
                required
              />
              I agree that IT TechFusion Solutions can review my request and
              contact me about it.
            </label>
            <Link href="/privacy-policy">Privacy policy</Link>
          </div>
        ) : (
          <p className="form-note">
            See how we handle your details in our{" "}
            <Link href="/privacy-policy">privacy policy</Link>.
          </p>
        )}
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
        {delivered && (
          <a className="textlink" href="https://wa.me/923056306376">
            Follow up on WhatsApp ↗
          </a>
        )}
      </div>
    </form>
  );
}
