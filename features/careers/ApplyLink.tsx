import { Arrow } from "@/features/landing/components/Arrow";

function googleFormLink() {
  const value = process.env.CAREERS_GOOGLE_FORM_URL;
  if (!value) return;
  try {
    const url = new URL(value);
    const isResponseForm =
      (url.hostname === "forms.gle" && url.pathname.length > 1) ||
      (url.hostname === "docs.google.com" &&
        /^\/forms\/d\/(?:e\/)?[^/]+\/viewform\/?$/.test(url.pathname));
    if (
      url.protocol === "https:" &&
      isResponseForm &&
      !url.username &&
      !url.password
    )
      return url.href;
  } catch {
    return;
  }
}

export function ApplyLink({
  role,
  label = "Apply now",
}: {
  role: string;
  label?: string;
}) {
  const href = googleFormLink() ?? "#";

  return (
    <a className="pill" href={href} aria-label={`${label} for ${role}`}>
      {label} <Arrow diagonal />
    </a>
  );
}

export function ApplicationInstructions() {
  return (
    <p>
      {googleFormLink()
        ? "Choose the position you’re applying for in the application form."
        : "Application links will be added here when the form is available."}
    </p>
  );
}
