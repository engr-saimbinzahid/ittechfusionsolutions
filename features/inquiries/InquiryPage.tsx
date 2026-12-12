import { RevealTitle } from "@/features/landing/components/RevealTitle";
import Link from "next/link";
import { InteriorLayout } from "@/features/landing/components/InteriorLayout";
import { InquiryForm } from "./InquiryForm";
export function InquiryPage({ quote = false }: { quote?: boolean }) {
  return (
    <InteriorLayout>
      <section
        className={
          "studio-surface " + (quote ? "brief-surface" : "contact-surface")
        }
      >
        <div className="container studio-split">
          <div className="studio-copy">
            <p className="studio-kicker">
              {quote ? "Project inquiry" : "Contact"}
            </p>
            <RevealTitle>
              {quote ? "Request a quote." : "Get in touch."}
            </RevealTitle>
            <p>
              {quote
                ? "Tell us what you want to build, the constraints and the timeline."
                : "Reach our engineering and academy team in Multan, Pakistan."}
            </p>
            {quote ? (
              <Link className="studio-link" href="/services">
                Browse services ↗
              </Link>
            ) : (
              <address>
                <a href="mailto:info@ittechfusionsolutions.com">
                  info@ittechfusionsolutions.com
                </a>
                <a href="tel:+923056306376">+92 305 6306376</a>
                <a href="https://wa.me/923056306376">Chat on WhatsApp ↗</a>
                <Link href="/quote">Request a project quote ↗</Link>
                <a href="https://www.linkedin.com/company/it-techfusion-solutions">
                  Find us on LinkedIn ↗
                </a>
              </address>
            )}
          </div>
          <div className="studio-panel">
            <h2>{quote ? "Your project brief" : "Send a message"}</h2>
            <InquiryForm mode={quote ? "quote" : "contact"} />
          </div>
        </div>
      </section>
    </InteriorLayout>
  );
}
