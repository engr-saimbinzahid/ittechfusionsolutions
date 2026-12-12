import { RevealTitle } from "@/features/landing/components/RevealTitle";
import { InteriorLayout } from "@/features/landing/components/InteriorLayout";
import { getCatalog } from "@/features/landing/data/catalog";
import { InquiryForm } from "@/features/inquiries/InquiryForm";
import { site } from "@/features/landing/data/content";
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
      <section className="container studio-section" id="openings">
        <h2>Open roles</h2>
        {jobs.map((j) => {
          const responsibilities = readJobList(j.responsibilities_json);
          const requirements = readJobList(j.requirements_json);
          return (
            <details className="role-row" key={j.slug}>
              <summary>
                <small>{j.department}</small>
                <strong>{j.title}</strong>
                <span>
                  {j.location} · {j.job_type}
                </span>
              </summary>
              <div className="role-details">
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
                <h3>Apply for this role</h3>
                <InquiryForm mode="career" role={j.title} />
              </div>
            </details>
          );
        })}
        {!jobs.length && (
          <p>
            Check the <a href={site + "/careers"}>careers directory</a> for
            current openings.
          </p>
        )}
      </section>
    </InteriorLayout>
  );
}
