import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

const DEFAULT_RECIPIENT = "info@ittechfusionsolutions.com";
const SENSITIVE_KEY = /(pass|token|secret|api[_-]?key|authorization|card|cvv|cvc|payment|otp)/i;
const MAX_LABEL = 80;
const MAX_VALUE = 6000;

let transport: Transporter | undefined;

function getTransport(): Transporter {
  if (transport) return transport;
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT ?? 465) || 465;
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASSWORD;
  if (!host || !user || !pass) throw new Error("SMTP environment variables are missing.");
  transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 15_000,
    greetingTimeout: 10_000,
    socketTimeout: 30_000,
  });
  return transport;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripControl(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

function titleCase(key: string): string {
  return key
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .slice(0, MAX_LABEL)
    .trim();
}

export interface NotificationField {
  label: string;
  value: string;
}

/** Drops sensitive keys (passwords, tokens, payment data) and caps lengths. */
export function sanitizeFields(fields: Record<string, string>): NotificationField[] {
  const rows: NotificationField[] = [];
  for (const [key, rawValue] of Object.entries(fields)) {
    if (SENSITIVE_KEY.test(key)) continue;
    const label = titleCase(stripControl(key));
    const value = stripControl(String(rawValue ?? "")).trim().slice(0, MAX_VALUE);
    if (!label || !value) continue;
    rows.push({ label, value });
  }
  return rows;
}

export interface FormNotification {
  formName: string;
  sourcePage?: string;
  fields: Record<string, string>;
  replyTo?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sends the standard notification email to CONTACT_EMAIL via the Hostinger
 * SMTP mailbox configured by SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASSWORD.
 * Rejects when SMTP is unavailable or refuses the message. Never logs secrets.
 */
export async function sendFormNotification(notification: FormNotification): Promise<void> {
  const user = process.env.SMTP_USER?.trim();
  if (!user) throw new Error("SMTP_USER is not configured.");
  const recipient = process.env.CONTACT_EMAIL?.trim() || DEFAULT_RECIPIENT;

  const formName = stripControl(notification.formName).replace(/[\r\n]/g, " ").trim().slice(0, 60) ||
    "Website form";
  const sourcePage = stripControl(notification.sourcePage ?? "")
    .replace(/[\r\n]/g, " ")
    .trim()
    .slice(0, 300) || "unknown";
  const replyTo =
    notification.replyTo && EMAIL_RE.test(notification.replyTo.trim())
      ? notification.replyTo.trim().slice(0, 254)
      : undefined;
  const rows = sanitizeFields(notification.fields);
  const submittedAt = new Date().toISOString();

  const text = [
    `New submission: ${formName}`,
    `Source page: ${sourcePage}`,
    `Submitted at: ${submittedAt}`,
    "",
    ...rows.map((row) => `${row.label}: ${row.value}`),
  ].join("\n");

  const html = `<!doctype html>
<html><body style="font-family:Arial,Helvetica,sans-serif;color:#111;line-height:1.5">
<h2 style="margin:0 0 4px">New website submission</h2>
<p style="margin:0 0 12px;color:#555"><strong>${escapeHtml(formName)}</strong> &middot; ${escapeHtml(sourcePage)} &middot; ${escapeHtml(submittedAt)}</p>
<table style="border-collapse:collapse;width:100%;max-width:640px">
${rows
  .map(
    (row) =>
      `<tr><th align="left" valign="top" style="border:1px solid #ddd;padding:8px;width:180px;background:#f7f7f7">${escapeHtml(row.label)}</th><td style="border:1px solid #ddd;padding:8px;white-space:pre-wrap">${escapeHtml(row.value)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="color:#888;font-size:12px;margin-top:16px">IT TechFusion Solutions &middot; automated website notification</p>
</body></html>`;

  const transporter = getTransport();
  await transporter.sendMail({
    from: `"IT TechFusion Website" <${user}>`,
    to: recipient,
    replyTo,
    subject: `[${formName}] New website submission`,
    text,
    html,
  });
}
