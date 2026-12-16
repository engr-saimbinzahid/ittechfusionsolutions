"use client";

import { useId, useState, type FormEvent } from "react";

export function NewsletterForm() {
  const inputId = useId();
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    setStatus("");
    setPending(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result: { subscribed?: boolean; error?: string } = await response.json();
      if (response.ok && result.subscribed) {
        form.reset();
        setStatus("You're subscribed.");
      } else {
        setStatus(result.error ?? "Signup failed. Please try again.");
      }
    } catch {
      setStatus("Couldn't reach the signup service. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="footer-newsletter" onSubmit={subscribe}>
      <label htmlFor={inputId}>Subscribe to our email newsletter</label>
      <input id={inputId} name="email" type="email" placeholder="Email address"
        autoComplete="email" required maxLength={254} readOnly={pending} />
      <button type="submit" disabled={pending}>{pending ? "Subscribing…" : "Subscribe"}</button>
      <p role="status">{status}</p>
    </form>
  );
}
