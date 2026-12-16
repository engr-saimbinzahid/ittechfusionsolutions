import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";
import { getPublishedDiplomas } from "@/features/landing/data/catalog";

export const metadata = {
  title: "IT Diploma Programs | IT TechFusion Solutions",
  description:
    "Explore six-month, one-year and two-year IT diploma programs and ask about upcoming intakes.",
};

export default async function DiplomaPage() {
  const programs = await getPublishedDiplomas();
  return (
    <InteriorLayout>
      <InteriorHero
        title="IT diploma programs"
        description="Study for six months, one year or two years through IT TechFusion’s Academy."
        image="/editorial/heroes/academy.webp"
      >
        <a className="pill white" href="#diploma-options">
          Browse diploma programs <Arrow />
        </a>
      </InteriorHero>
      <section className="section">
        <div className="container">
          <SectionHeading
            title="Diploma programs"
            description="Explore the published programs, their study plans, and entry details. Contact the Academy to confirm current intake availability."
          />
          <div className="editorial-grid diploma-catalog">
            {programs.map((program) => {
              const facts: Array<readonly [string, string | null]> = [
                ["Schedule", program.schedule],
                ["Eligibility", program.eligibility],
                ["Instructor", program.instructor],
                ["Fee", program.fee],
              ];
              return (
                <article key={program.slug} id={program.slug}>
                  <p className="catalog-category">
                    {program.category} · {program.duration}
                  </p>
                  <h3>{program.title}</h3>
                  <p>{program.short_description}</p>
                  <p>{program.full_description}</p>
                  <dl className="diploma-facts">
                    {facts.map(([label, value]) =>
                      value &&
                      !/^contact for fee details$/i.test(value.trim()) ? (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ) : null,
                    )}
                  </dl>
                  {program.learning_outcomes.length > 0 && (
                    <details>
                      <summary>Learning outcomes</summary>
                      <ul>
                        {program.learning_outcomes.map((outcome) => (
                          <li key={outcome}>{outcome}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                  {program.curriculum.length > 0 && (
                    <details>
                      <summary>Curriculum</summary>
                      <ol>
                        {program.curriculum.map((module) => (
                          <li key={module}>{module}</li>
                        ))}
                      </ol>
                    </details>
                  )}
                  {program.prerequisites.length > 0 && (
                    <details>
                      <summary>Prerequisites</summary>
                      <ul>
                        {program.prerequisites.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                  <Link
                    className="textlink"
                    href={`/contact?topic=diploma&program=${encodeURIComponent(program.slug)}`}
                  >
                    Ask about this program <Arrow diagonal />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="collaboration-band">
        <div className="container collaboration-copy">
          <div>
            <h2>Find the right program for you</h2>
            <p>
              Ask about available intakes, entry requirements, fees, and how the
              chosen program is assessed.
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
