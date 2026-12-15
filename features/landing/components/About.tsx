import Link from "next/link";
import { chiefExecutive, graphicsLead } from "../data/content";
import { Arrow } from "./Arrow";
const destinations = [
  [
    "For businesses",
    "Plan a fixed-scope project or choose ongoing engineering support.",
    "View packages",
    "/services#pricing",
  ],
  [
    "For learners",
    "Find a technical course, join a practical workshop or pursue a diploma.",
    "Browse courses",
    "/academy#courses",
  ],
  [
    "For collaborators",
    "Explore technology partnerships and academic collaborations.",
    "Explore partnerships",
    "#collaborations",
  ],
  [
    "For instructors",
    "Teach live online sessions with our training team. Applicants must live in Multan.",
    "See teaching openings",
    "/careers#openings",
  ],
] as const;
export function About() {
  return (
    <section className="section company container" id="about">
      <div className="sectionhead">
        <h2>
          One team for engineering <em>and education.</em>
        </h2>
        <p>
          Based in Multan, IT TechFusion Solutions works with businesses and
          learners in Pakistan and worldwide.
        </p>
      </div>
      <div className="audiences">
        {destinations.map(([title, desc, action, path]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{desc}</p>
            <Link href={path}>
              {action}
              <Arrow />
            </Link>
          </article>
        ))}
      </div>
      <a className="pill" href={"/portfolio"}>
        Explore our projects <Arrow />
      </a>
      <section className="home-leadership" aria-label="Company leadership">
        <ul className="leadership-list">
          {[chiefExecutive, graphicsLead].map((person) => (
            <li key={person.name}>
              <span className="leadership-monogram" aria-hidden="true">
                {person.initials}
              </span>
              <div>
                <h3>{person.name}</h3>
                <p className="leadership-role">{person.role}</p>
                {"description" in person && <p>{person.description}</p>}
              </div>
            </li>
          ))}
        </ul>
        <Link className="textlink" href="/about#team">
          Meet the team <Arrow diagonal />
        </Link>
      </section>
    </section>
  );
}
