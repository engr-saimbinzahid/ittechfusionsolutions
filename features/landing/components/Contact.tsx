import Image from "next/image";
import { NewsletterForm } from "@/features/newsletter/NewsletterForm";
import Link from "next/link";
import { email, navigation } from "../data/content";
import { Arrow } from "./Arrow";
import { SocialLinks } from "./SocialLinks";
import { FooterGlow } from "./FooterGlow";
export function Contact() {
  return (
    <>
      <section id="contact" className="contactbox container">
        <h2>
          Ready to start your project
          <br />
          or join the academy?
        </h2>
        <p>Talk with our engineering and enrollment team.</p>
        <Link className="pill white" href="/contact">
          Get in touch <Arrow />
        </Link>
        <SocialLinks />
      </section>
      <footer>
        <FooterGlow />
        <div className="footer-wordmark" aria-hidden="true">
          IT TECHFUSION
        </div>
        <div className="container footgrid">
          <div>
            <Link href="/" className="footer-brand">
              <Image src="/brand/it-techfusion-logo.png" alt="IT TechFusion Solutions" width={1536} height={1024} sizes="9rem" />
            </Link>
            <p>Multan, Punjab, Pakistan</p>
          </div>
          <div>
            <h3>Explore</h3>
            {navigation.map(([label, href]) => (
              <Link key={label} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Resources</h3>
            {[
              ["Request a quote", "quote"],
              ["Careers", "careers"],
              ["AI assistant", "assistant"],
              ["Become an affiliate partner", "affiliate-partner"],
              ["Verify a certificate", "verify-certificate"],
              ["Privacy policy", "privacy-policy"],
              ["Terms & conditions", "terms"],
              ["Refund policy", "refund-policy"],
            ].map(([label, path]) => (
              <Link key={path} href={"/" + path}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Contact us</h3>
            <a href={"mailto:" + email}>{email}</a>
            <a href="tel:+923056306376">+92 305 6306376</a>
            <a href="https://wa.me/923056306376">Chat on WhatsApp</a>
            <NewsletterForm />
          </div>
        </div>
        <div className="container footer-social">
          <SocialLinks />
        </div>
      </footer>
    </>
  );
}
