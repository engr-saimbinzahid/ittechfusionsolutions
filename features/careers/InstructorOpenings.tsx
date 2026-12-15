import { SectionHeading } from "@/features/landing/components/InteriorLayout";
import { ApplyLink, ApplicationInstructions } from "./ApplyLink";
import { instructorOpenings, instructorRequirements } from "./openings";

export function InstructorOpenings() {
  return (
    <section className="container studio-section" id="openings">
      <SectionHeading
        title="Online instructor & trainer openings"
        description="Fully remote teaching roles for applicants who live in Multan, Pakistan."
      />
      <div className="hiring-intro">
        <div>
          <h3>What we look for</h3>
          <ul>
            {instructorRequirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        </div>
        <ApplicationInstructions />
      </div>
      <nav className="hiring-jump" aria-label="Hiring categories">
        {instructorOpenings.map(({ id, title }) => (
          <a href={`#hiring-${id}`} key={id}>
            {title}
          </a>
        ))}
      </nav>
      <div className="hiring-groups">
        {instructorOpenings.map(({ id, title, description, roles }) => (
          <section
            id={`hiring-${id}`}
            key={id}
            aria-labelledby={`heading-${id}`}
          >
            <div className="hiring-category">
              <h3 id={`heading-${id}`}>{title}</h3>
              <ApplyLink label="Apply to this category" role={title} />
            </div>
            {description && <p>{description}</p>}
            <ul>
              {roles.map((role) => (
                <li key={role}>
                  <span>{role}</span>
                  <ApplyLink role={role} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
