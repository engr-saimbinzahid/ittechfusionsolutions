import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";
import { diplomaMilestones } from "./content";

export function DiplomaJourney({ showLink = false }: { showLink?: boolean }) {
  return (
    <section id="diploma-journey" className="section diploma-journey">
      <div className="container split">
        <div>
          <h2>The two-year diploma journey</h2>
          <p>
            A guide to how learning can progress from guided practice to applied
            project work. Ask the Academy for the syllabus and assessment
            details for your intake.
          </p>
          {showLink && (
            <Link className="pill" href="/diplomas">
              Explore diplomas <Arrow />
            </Link>
          )}
        </div>
        <ol className="diploma-milestones">
          {diplomaMilestones.map(({ phase, title, detail }) => (
            <li key={phase}>
              <p>{phase}</p>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
