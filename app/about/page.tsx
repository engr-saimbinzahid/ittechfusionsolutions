import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";
import { site } from "@/features/landing/data/content";
import { TeamSection } from "@/features/team/TeamSection";

export const metadata: Metadata = {
  title: "About IT TechFusion Solutions | Multan, Pakistan",
  description:
    "Learn about IT TechFusion Solutions, its technology services, practical education, leadership and roots in Multan.",
};

const principles = [
  [
    "Learn through practice",
    "Technical education grounded in project work, practical labs and guidance from practitioners.",
  ],
  [
    "Build with care",
    "Software, cloud infrastructure and security work shaped around defined requirements and delivery.",
  ],
  [
    "Grow with purpose",
    "Develop technical capability for businesses and learners in Multan and beyond.",
  ],
];

export default function AboutPage() {
  return (
    <InteriorLayout>
      <InteriorHero
        title="Engineering digital solutions. Mentoring future tech leaders."
        description="Based in Multan, Punjab, Pakistan, IT TechFusion Solutions brings technology services and practical IT education together."
        image="/editorial/heroes/about.webp"
      >
        <Link className="pill white" href="/services">
          Explore services
        </Link>
      </InteriorHero>
      <section className="section">
        <div className="container split about-story">
          <div>
            <SectionHeading title="A technology partner shaped by real work" />
            <p>
              IT TechFusion Solutions was established in Multan to bring
              enterprise technology services and practical technical education
              together. The company builds software, works across cybersecurity
              and cloud operations, and teaches technical skills through applied
              learning.
            </p>
            <p>
              Its work connects business delivery with an academy focused on
              real tools, disciplined workflows and project practice.
            </p>
          </div>
          <figure className="about-photo">
            <Image
              src="/editorial/heroes/about-mentorship.webp"
              alt="Illustration of an engineer and mentor reviewing work together"
              width={740}
              height={535}
            />
            <figcaption>
              Learn · Build · Grow
              <br />
              Multan, Punjab, Pakistan
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <SectionHeading
            title="What guides our work"
            description="Technology delivery and technical education share the same practical foundation."
          />
          <div className="editorial-grid">
            {principles.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <TeamSection />
      <section className="collaboration-band">
        <div className="container collaboration-copy">
          <div>
            <h2>Good work grows through collaboration.</h2>
            <p>
              IT TechFusion works across technology delivery, business
              collaboration and technical education.
            </p>
          </div>
          <a className="pill white" href={site + "/partners.html"}>
            Partnership enquiries
          </a>
        </div>
      </section>
    </InteriorLayout>
  );
}
