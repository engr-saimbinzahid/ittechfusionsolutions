import { getPublishedPlans } from "@/features/inquiries/plans";
import { site } from "@/features/landing/data/content";
import { sendFormNotification } from "@/lib/mailer";
import { submissionRetryAfter } from "@/lib/rate-limit";

const textFields = [
  "full_name",
  "email",
  "phone",
  "inquiry_type",
  "interest_target",
  "message",
  "company_name",
  "country",
  "website_url",
  "contact_method",
  "service_required",
  "project_budget",
  "budget_currency",
  "expected_deadline",
  "project_description",
  "file_attachment_url",
] as const;
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json"))
    return Response.json(
      { success: false, error: "Expected JSON." },
      { status: 415 },
    );
  const body = await request.text();
  if (body.length > 32000)
    return Response.json(
      { success: false, error: "Inquiry is too long." },
      { status: 413 },
    );
  let input: Record<string, unknown>;
  try {
    input = JSON.parse(body);
    if (!input || typeof input !== "object" || Array.isArray(input))
      throw Error();
  } catch {
    return Response.json(
      { success: false, error: "Invalid inquiry." },
      { status: 400 },
    );
  }
  if (input.honeypot) return Response.json({ success: true });
  const fields = Object.fromEntries(
    textFields.map((key) => [
      key,
      typeof input[key] === "string" ? input[key].trim() : "",
    ]),
  );
  const quote = fields.inquiry_type === "Project Quote Request";
  const packageSlug =
    typeof input.package_slug === "string" ? input.package_slug.trim() : "";
  const error =
    fields.full_name.length < 2
      ? "Enter your full name."
      : !/^\S+@\S+\.\S+$/.test(fields.email)
        ? "Enter a valid email address."
        : !/^\+?[\d\s().-]{6,30}$/.test(fields.phone) ||
            fields.phone.replace(/\D/g, "").length < 6
          ? "Enter a valid phone number."
          : fields.message.length < 10
            ? "Please add a little more detail to your message."
            : !fields.interest_target
              ? "Select an inquiry topic."
              : fields.inquiry_type === "Career Application" &&
                  !/^https:\/\/[^\s/]+/i.test(fields.file_attachment_url)
                ? "Include a shareable HTTPS link to your CV."
                : "";
  if (error) return Response.json({ success: false, error }, { status: 422 });
  if (quote && input.privacy_consent !== "yes") {
    return Response.json(
      {
        success: false,
        error: "Please agree to be contacted about your quote.",
      },
      { status: 422 },
    );
  }
  const plan =
    quote && packageSlug
      ? (await getPublishedPlans()).find((item) => item.slug === packageSlug)
      : undefined;
  if (quote && packageSlug && !plan) {
    return Response.json(
      {
        success: false,
        error: "That plan is unavailable. Please choose a current plan.",
      },
      { status: 422 },
    );
  }
  const isForwarded = Boolean(request.headers.get("x-ittechfusion-forward"));
  if (!isForwarded) {
    const retryAfter = submissionRetryAfter(request.headers, "inquiry");
    if (retryAfter) {
      return Response.json(
        { success: false, error: "Too many submissions. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(retryAfter) } },
      );
    }

    // Primary delivery: notification email to CONTACT_EMAIL over Hostinger SMTP.
    try {
      await sendFormNotification({
        formName:
          fields.inquiry_type === "Career Application"
            ? "Career Application"
            : quote
              ? "Project Quote Request"
              : "Contact Inquiry",
        sourcePage: request.headers.get("referer") || "unknown",
        fields: {
          ...fields,
          ...(plan ? { monthly_package_interest: `${plan.name} Package` } : {}),
        },
        replyTo: fields.email || undefined,
      });
    } catch {
      return Response.json(
        { success: false, error: "Delivery could not be confirmed." },
        { status: 502 },
      );
    }
  }

  // Legacy storage forward, kept for a configured external backend. It never
  // runs against this app itself (self-target or internal forward), and never
  // from dev servers, so it cannot recurse or push test data to production.
  const target = new URL(site);
  const requestHost = (
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host") ||
    ""
  ).toLowerCase();
  const isSelfTarget = target.host.toLowerCase() === requestHost;
  if (!isForwarded && !isSelfTarget && process.env.NODE_ENV === "production") {
    try {
      const upstream = await fetch(site + "/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-ittechfusion-forward": "1",
        },
        body: JSON.stringify({
          ...fields,
          monthly_package_interest: plan ? `${plan.name} Package` : undefined,
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await upstream.json();
      if (!upstream.ok || result.success !== true) throw Error();
    } catch {
      return Response.json(
        { success: false, error: "Delivery could not be confirmed." },
        { status: 502 },
      );
    }
  }
  return Response.json({ success: true });
}
