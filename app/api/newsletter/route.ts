import { createHash, randomUUID } from "node:crypto";
import { link, mkdir, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { readJson } from "@/lib/json-body";
import { sendFormNotification } from "@/lib/mailer";
import { submissionRetryAfter } from "@/lib/rate-limit";

function hasCode(error: unknown, code: string) {
  return error instanceof Error && "code" in error && error.code === code;
}

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await readJson(request, 1024);
  } catch {
    return Response.json({ error: "Invalid signup." }, { status: 400 });
  }
  const email = input && typeof input === "object" && "email" in input &&
    typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const retryAfter = submissionRetryAfter(request.headers, "newsletter");
  if (retryAfter) {
    return Response.json(
      { error: "Too many attempts. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  const directory = process.env.NEWSLETTER_DATA_DIR?.trim() ||
    join(process.cwd(), ".data", "newsletter");
  const id = createHash("sha256").update(email).digest("hex");
  const temporary = join(directory, `.${randomUUID()}.tmp`);
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(temporary, JSON.stringify({ email, subscribedAt: new Date().toISOString() }), {
      mode: 0o600,
      flag: "wx",
    });
    try {
      await link(temporary, join(directory, `${id}.json`));
    } catch (error) {
      if (!hasCode(error, "EEXIST")) throw error;
    }
    // Notification email is best-effort: the subscription is already stored,
    // so an SMTP outage must not fail the signup.
    await sendFormNotification({
      formName: "Newsletter Signup",
      sourcePage: request.headers.get("referer") || "footer newsletter",
      fields: { email },
      replyTo: email,
    }).catch(() => undefined);
    return Response.json({ subscribed: true });
  } catch {
    return Response.json({ error: "Signup is temporarily unavailable. Please try again." }, { status: 503 });
  } finally {
    await unlink(temporary).catch(() => undefined);
  }
}
