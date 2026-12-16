import { readJson } from "@/lib/json-body";
import { sendFormNotification } from "@/lib/mailer";
import { submissionRetryAfter } from "@/lib/rate-limit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELDS = 40;
const MAX_FIELD_KEY = 80;
const MAX_FIELD_VALUE = 6000;

function badRequest(error: string) {
  return Response.json({ success: false, error }, { status: 400 });
}

/**
 * Reusable form-notification endpoint: validates, rate limits and sanitizes a
 * submission, then emails it to CONTACT_EMAIL over the Hostinger SMTP mailbox.
 * The visitor address (fields.email) becomes Reply-To when valid.
 */
export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await readJson(request, 32_768);
  } catch {
    return badRequest("Invalid submission.");
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return badRequest("Invalid submission.");
  }
  const record = input as Record<string, unknown>;
  const formName =
    typeof record.form === "string" ? record.form.trim().slice(0, 60) : "";
  const sourcePage =
    typeof record.source === "string" ? record.source.trim().slice(0, 300) : "";
  if (!formName) return badRequest("Missing form name.");

  // Rate limit before any heavy work so floods are rejected cheaply.
  const retryAfter = submissionRetryAfter(request.headers, "email");
  if (retryAfter) {
    return Response.json(
      { success: false, error: "Too many submissions. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  // Honeypot: accept silently so bots see success.
  if (typeof record.honeypot === "string" && record.honeypot.trim()) {
    return Response.json({ success: true });
  }

  const rawFields = record.fields;
  if (!rawFields || typeof rawFields !== "object" || Array.isArray(rawFields)) {
    return badRequest("Missing form fields.");
  }
  const fields: Record<string, string> = {};
  const entries = Object.entries(rawFields as Record<string, unknown>);
  if (entries.length > MAX_FIELDS) return badRequest("Too many fields.");
  for (const [key, value] of entries) {
    if (!key.trim() || key.length > MAX_FIELD_KEY) return badRequest("Invalid field.");
    if (typeof value !== "string") return badRequest("Invalid field value.");
    if (value.length > MAX_FIELD_VALUE) return badRequest("Field is too long.");
    fields[key.trim()] = value;
  }
  if (!Object.keys(fields).length) return badRequest("Missing form fields.");

  const email = fields.email?.trim() ?? "";
  if (email && (email.length > 254 || !EMAIL_RE.test(email))) {
    return Response.json(
      { success: false, error: "Enter a valid email address." },
      { status: 422 },
    );
  }

  try {
    await sendFormNotification({
      formName,
      sourcePage: sourcePage || request.headers.get("referer") || "unknown",
      fields,
      replyTo: email || undefined,
    });
    return Response.json({ success: true });
  } catch {
    return Response.json(
      { success: false, error: "Delivery could not be confirmed." },
      { status: 502 },
    );
  }
}
