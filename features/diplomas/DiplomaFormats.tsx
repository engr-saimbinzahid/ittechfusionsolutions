import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";
import { SectionHeading } from "@/features/landing/components/InteriorLayout";
import { diplomaFormats } from "./programs";

export function DiplomaFormats() {
  return (
    <section id="diploma-options" className="section">
      <div className="container">
        <SectionHeading
          title="Choose your diploma duration"
          description="Compare the Academy’s six-month, one-year and two-year pathways. Ask about current intake dates and enrollment requirements."
        />
        <div className="editorial-grid diploma-formats">
          {diplomaFormats.map(({ id, duration, summary, programs }) => (
            <article key={id} id={id}>
              <h3>{duration}</h3>
              <p>{summary}</p>
              <ul>
                {programs.map(([slug, name]) => (
                  <li key={slug}>
                    <Link
                      className="diploma-format-link"
                      href={`/contact?topic=diploma&program=${slug}`}
                    >
                      <span>{name}</span>
                      <Arrow diagonal />
                    </Link>
                  </li>
                ))}
              </ul>
              {id === "two-years" && (
                <a className="textlink" href="#diploma-journey">
                  View the two-year timeline
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
