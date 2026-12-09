import { site } from "../data/content";
import { Arrow } from "./Arrow";
const destinations = [
  [
    "For businesses",
    "Plan a fixed-scope project or choose ongoing engineering support.",
    "View packages",
    "packages",
  ],
  [
    "For learners",
    "Find a technical course, join a practical workshop or pursue a diploma.",
    "Browse courses",
    "courses",
  ],
  [
    "For collaborators",
    "Explore technology partnerships and academic collaborations.",
    "Explore partnerships",
    "partners",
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
            <a href={site + "/" + path + ".html"}>
              {action}
              <Arrow />
            </a>
          </article>
        ))}
      </div>
      <a className="pill" href={site + "/projects.html"}>
        Explore our projects <Arrow />
      </a>
    </section>
  );
}
