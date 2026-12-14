import { RevealTitle } from "@/features/landing/components/RevealTitle";
import Link from "next/link";
import type { ReactNode } from "react";
import { InteriorLayout } from "@/features/landing/components/InteriorLayout";
import { InquiryForm } from "./InquiryForm";
import { SocialLinks } from "@/features/landing/components/SocialLinks";
export function InquiryPage({
  quote = false,
  children,
}: {
  quote?: boolean;
  children?: ReactNode;
}) {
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
              <div className="project-inquiry-links">
                <Link className="studio-link" href="/services">Browse services ↗</Link>
                <Link className="studio-link" href="/blog/how-to-write-a-software-project-brief">How to write a project brief ↗</Link>
              </div>
            ) : (
              <address>
                <a href="mailto:info@ittechfusionsolutions.com">
                  info@ittechfusionsolutions.com
                </a>
                <a href="tel:+923056306376">+92 305 6306376</a>
                <a href="https://wa.me/923056306376">Chat on WhatsApp ↗</a>
                <Link href="/quote">Request a project quote ↗</Link>
              </address>
            )}
            {!quote && <SocialLinks />}
          </div>
          <div className="studio-panel">
            <h2>{quote ? "Your project brief" : "Send a message"}</h2>
            {children ?? <InquiryForm mode="contact" />}
          </div>
        </div>
      </section>
    </InteriorLayout>
  );
}
