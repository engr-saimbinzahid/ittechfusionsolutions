"use client";
import { useState, type FormEvent } from "react";
type Credential = {
  recipient_name: string;
  program_title: string;
  issue_date: string;
  certificate_code: string;
};
export function CertificateLookup() {
  const [record, setRecord] = useState<Credential | null>(null),
    [message, setMessage] = useState(""),
    [pending, setPending] = useState(false);
  async function lookup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const code = String(new FormData(e.currentTarget).get("code")).trim();
    setPending(true);
    setRecord(null);
    setMessage("Checking the registry…");
    try {
      const r = await fetch("/api/verify/" + encodeURIComponent(code), {
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
      });
      const j = await r.json();
      if (!r.ok || !j.success) throw Error();
      if (j.verified && j.data) {
        setRecord(j.data);
        setMessage("Certificate verified.");
      } else setMessage(j.message || "No active certificate matches this code.");
    } catch {
      setMessage("The registry is unavailable. Please try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <form onSubmit={lookup} className="fusion-form">
      <label className="wide">
        Certificate code
        <input
          name="code"
          placeholder="ITTF-…"
          required
          pattern="[A-Za-z0-9_\-]+"
          maxLength={100}
        />
      </label>
      <div className="wide">
        <button className="fusion-button" disabled={pending}>
          Verify certificate
        </button>
        <div role="status">
          <p>{message}</p>
          {record && (
            <dl>
              {Object.entries({
                Recipient: record.recipient_name,
                Program: record.program_title,
                Issued: record.issue_date,
                Code: record.certificate_code,
              }).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </form>
  );
}
