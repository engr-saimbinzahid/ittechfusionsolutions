import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";
import { DiplomaFormats } from "@/features/diplomas/DiplomaFormats";
import { DiplomaJourney } from "@/features/diplomas/DiplomaJourney";
import { diplomaAreas } from "@/features/diplomas/content";

export const metadata = {
  title: "IT Diploma Programs | IT TechFusion Solutions",
  description:
    "Explore six-month, one-year and two-year IT diploma programs and ask about upcoming intakes.",
};

export default function DiplomaPage() {
  return (
    <InteriorLayout>
      <InteriorHero
        title="IT diploma programs"
        description="Study for six months, one year or two years through IT TechFusion’s Academy."
        image="/editorial/heroes/academy.webp"
      >
        <a className="pill white" href="#diploma-options">
          Compare diploma options <Arrow />
        </a>
      </InteriorHero>
      <DiplomaFormats />
      <DiplomaJourney />
      <section className="section">
        <div className="container">
          <SectionHeading
            title="Explore learning areas"
            description="These areas reflect the Academy’s published diploma subjects. Confirm which modules are offered in your chosen intake."
          />
          <div className="editorial-grid">
            {diplomaAreas.map(([title, detail]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="collaboration-band">
        <div className="container collaboration-copy">
          <div>
            <h2>Find the right program for you</h2>
            <p>
              Ask about available intakes, entry requirements, fees, and how the
              your chosen program is assessed.
            </p>
          </div>
          <Link className="pill white" href="/contact?topic=diploma">
            Send a diploma inquiry <Arrow />
          </Link>
        </div>
      </section>
    </InteriorLayout>
  );
}
