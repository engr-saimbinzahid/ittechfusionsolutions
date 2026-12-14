import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";
import { DiplomaJourney } from "@/features/diplomas/DiplomaJourney";
import { diplomaAreas } from "@/features/diplomas/content";

export const metadata = {
  title: "Two-Year IT Diplomas | IT TechFusion Solutions",
  description:
    "Explore two-year IT diploma programs, practical learning goals, and inquiries for upcoming intakes.",
};

export default function DiplomaPage() {
  return (
    <InteriorLayout>
      <InteriorHero
        title="Two-year IT diploma programs"
        description="Build technical foundations and apply them to practical projects over two years."
        image="/editorial/heroes/academy.webp"
      >
        <Link className="pill white" href="/contact?topic=diploma">
          Ask about enrollment <Arrow />
        </Link>
      </InteriorHero>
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
              two-year program is assessed.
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
