import { Suspense } from "react";
import { InquiryPage } from "@/features/inquiries/InquiryPage";
import { QuoteFormContent } from "@/features/inquiries/QuoteFormContent";

export const metadata = { title: "Request a Quote | IT TechFusion Solutions" };

export default function QuotePage({ searchParams }: PageProps<"/quote">) {
  return (
    <InquiryPage quote>
      <Suspense fallback={<p role="status">Loading the quote form…</p>}>
        <QuoteFormContent searchParams={searchParams} />
      </Suspense>
    </InquiryPage>
  );
}
