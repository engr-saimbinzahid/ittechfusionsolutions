import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";

export const metadata = {
  title: "Become an Affiliate Partner | IT TechFusion Solutions",
  description:
    "Explore referrals, technology collaboration and education partnerships with IT TechFusion Solutions.",
};

const opportunities = [
  [
    "Project referrals",
    "Introduce businesses that need software development, cloud services, automation or digital support.",
  ],
  [
    "Technology delivery",
    "Propose a project where our teams can work together, with responsibilities and deliverables agreed in advance.",
  ],
  [
    "Training collaboration",
    "Suggest a workshop, mentoring initiative or learning opportunity for your organization or community.",
  ],
] as const;

export default function AffiliatePartnerPage() {
  return (
    <InteriorLayout>
      <InteriorHero
        title="Become an affiliate partner"
        description="Work with IT TechFusion Solutions on client referrals, technology projects or practical training."
        image="/editorial/heroes/about-mentorship.webp"
      >
        <Link href="/contact?topic=affiliate" className="pill white">
          Send a partnership inquiry <Arrow />
        </Link>
      </InteriorHero>
      <section className="section">
        <div className="container">
          <SectionHeading title="Ways to work together" />
          <div className="editorial-grid">
            {opportunities.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="collaboration-band">
        <div className="container collaboration-copy">
          <div>
            <h2>Tell us what you have in mind</h2>
            <p>
              Share your organization, the clients or learners you serve, and
              what you’d like to do together. We’ll discuss responsibilities and
              terms before any work begins.
            </p>
          </div>
          <Link href="/contact?topic=affiliate" className="pill white">
            Start an inquiry <Arrow />
          </Link>
        </div>
      </section>
    </InteriorLayout>
  );
}
