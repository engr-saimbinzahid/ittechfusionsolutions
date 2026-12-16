import certificates from "@/features/content/data/certificates.json";

type CertificateRecord = {
  certificate_code: string;
  recipient_name: string;
  program_title: string;
  issue_date: string;
  is_active: number;
};

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/verify/[code]">,
) {
  const code = (await params).code.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{1,100}$/.test(code)) {
    return Response.json(
      { success: false, verified: false, message: "Enter a valid certificate code." },
      { status: 400 },
    );
  }

  const record = (certificates as CertificateRecord[]).find(
    (certificate) =>
      certificate.is_active === 1 &&
      certificate.certificate_code.trim().toUpperCase() === code,
  );
  if (!record) {
    return Response.json({
      success: true,
      verified: false,
      message: certificates.length
        ? "No active certificate matches this code."
        : "The local registry has no imported certificate records yet.",
    });
  }

  return Response.json({
    success: true,
    verified: true,
    data: record,
    message: "Certificate verified successfully.",
  });
}
