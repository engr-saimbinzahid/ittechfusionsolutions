import { RevealTitle } from "@/features/landing/components/RevealTitle";
import { InteriorLayout } from "@/features/landing/components/InteriorLayout";
import { getCatalog } from "@/features/landing/data/catalog";
import { ApplyLink } from "@/features/careers/ApplyLink";
import { InstructorOpenings } from "@/features/careers/InstructorOpenings";
export const metadata = { title: "Careers | IT TechFusion Solutions" };
interface Job {
  slug: string;
  title: string;
  location: string;
  job_type: string;
  department: string;
  experience_level: string;
  short_description: string;
  is_active: number;
  requirements_json: string;
  responsibilities_json: string;
}
function readJobList(value: string): string[] {
  try {
    const data = JSON.parse(value);
    return Array.isArray(data)
      ? data.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}
export default async function Careers() {
  const jobs = (await getCatalog<Job>("careers")).filter(
    (j) => j.is_active === 1,
  );
  return (
    <InteriorLayout>
      <section className="careers-intro studio-surface">
        <div className="container studio-copy">
          <p className="studio-kicker">Careers</p>
          <RevealTitle>{"Work with us."}</RevealTitle>
          <p>
            Explore engineering and teaching opportunities with IT TechFusion
            Solutions.
          </p>
          <a className="studio-link" href="#openings">
            View open roles ↓
          </a>
        </div>
      </section>
      <InstructorOpenings />
      {jobs.length > 0 && (
        <section className="container studio-section" id="engineering-openings">
          <h2>Engineering openings</h2>
          {jobs.map((j) => {
            const responsibilities = readJobList(j.responsibilities_json);
            const requirements = readJobList(j.requirements_json);
            return (
              <article className="role-row" key={j.slug}>
                <div className="hiring-category">
                  <div>
                    <h3>{j.title}</h3>
                    <p>
                      {j.department} · {j.location} · {j.job_type}
                    </p>
                  </div>
                  <ApplyLink role={j.title} />
                </div>
                <details className="role-details">
                  <summary>View role details</summary>
                  <p>{j.short_description}</p>
                  <p>{j.experience_level}</p>
                  {responsibilities.length > 0 && (
                    <>
                      <h3>What you’ll do</h3>
                      <ul>
                        {responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {requirements.length > 0 && (
                    <>
                      <h3>What you’ll need</h3>
                      <ul>
                        {requirements.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </details>
              </article>
            );
          })}
        </section>
      )}
    </InteriorLayout>
  );
}
