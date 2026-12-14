import { Suspense } from "react";
import { InquiryPage } from "@/features/inquiries/InquiryPage";
import { InquiryForm } from "@/features/inquiries/InquiryForm";
export const metadata = { title: "Contact | IT TechFusion Solutions" };

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <InquiryPage>
      <Suspense fallback={<p role="status">Loading the contact form…</p>}>
        <ContactForm searchParams={searchParams} />
      </Suspense>
    </InquiryPage>
  );
}

async function ContactForm({
  searchParams,
}: Pick<PageProps<"/contact">, "searchParams">) {
  const { topic } = await searchParams;
  const selected =
    topic === "diploma"
      ? "Diploma enrollment"
      : topic === "partnership"
        ? "Partnerships"
        : "";
  return <InquiryForm key={selected} mode="contact" initialTopic={selected} />;
}
