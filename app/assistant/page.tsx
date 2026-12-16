import type { Metadata } from "next";
import Link from "next/link";
import { AssistantChat } from "@/features/assistant/AssistantChat";
import { InteriorHero, InteriorLayout } from "@/features/landing/components/InteriorLayout";

export const metadata: Metadata = {
  title: "Website Assistant | IT TechFusion Solutions",
};

export default function AssistantPage() {
  return (
    <InteriorLayout>
      <InteriorHero title="Ask IT TechFusion"
        description="Find the right engineering service, training program, or page on our website."
        image="/editorial/heroes/academy.webp" />
      <section className="section">
        <div className="container">
          <AssistantChat />
          <p className="assistant-contact">Need to speak with the team? <Link href="/contact">Contact us</Link>.</p>
        </div>
      </section>
    </InteriorLayout>
  );
}
