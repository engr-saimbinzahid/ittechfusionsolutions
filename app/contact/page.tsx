import {
  isClosedWorkshop,
  publishedCourses,
  publishedWorkshops,
} from "@/features/academy/catalog";
import { diplomaInquiryMessage } from "@/features/diplomas/programs";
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
  const { topic, program, training } = await searchParams;
  const topics: Readonly<Record<string, string>> = {
    diploma: "Diploma enrollment",
    partnership: "Partnerships",
    affiliate: "Affiliate partnership",
    course: "Academy enrollment",
    workshop: "Technical workshops",
  };
  const selected =
    typeof topic === "string" && Object.hasOwn(topics, topic)
      ? topics[topic]
      : "";
  let message =
    topic === "diploma" && typeof program === "string"
      ? diplomaInquiryMessage(program)
      : "";
  if (typeof training === "string" && topic === "course") {
    const course = (await publishedCourses()).find(
      ({ slug }) => slug === training,
    );
    if (course)
      message = `I’m interested in ${course.title}. Please let me know the next intake and enrollment details.`;
  }
  if (typeof training === "string" && topic === "workshop") {
    const workshop = (await publishedWorkshops()).find(
      ({ slug }) => slug === training,
    );
    if (workshop) {
      message = isClosedWorkshop(workshop)
        ? `Please let me know when the next cohort for ${workshop.title} is available.`
        : `I’m interested in ${workshop.title}. Please confirm availability and how to register.`;
    }
  }
  return (
    <InquiryForm
      key={selected + message}
      mode="contact"
      initialTopic={selected}
      initialMessage={message}
    />
  );
}
