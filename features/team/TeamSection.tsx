import Image from "next/image";
import { chiefExecutive, coFounder } from "@/features/landing/data/content";
import { getCatalog } from "@/features/landing/data/catalog";
import styles from "./team.module.css";

interface TeamEntry {
  id: number;
  name: string;
  department: string;
  designation: string;
  bio: string | null;
  image_url: string | null;
}

const placeholderNames = new Set([
  "lead developer",
  "security specialist",
  "senior instructor",
  "ai engineer",
  "devops specialist",
]);
const localHeadshots: Record<string, string> = {
  "/uploads/team/team_pic_1796670071999_a3cd5803c1c7.png":
    "/team/muhammad-saim-bin-zahid.webp",
};

export async function TeamSection() {
  const roster = await getCatalog<TeamEntry>("team");
  const founders = [chiefExecutive, coFounder].map((founder) => {
    const listing = roster.find(
      (entry) => entry.name.toLowerCase() === founder.name.toLowerCase(),
    );
    return {
      name: founder.name,
      role: listing?.designation || founder.role,
      bio:
        listing?.bio || ("description" in founder ? founder.description : null),
      photo: listing?.image_url ? localHeadshots[listing.image_url] : undefined,
      initials: founder.initials,
    };
  });
  const specialists = roster.filter(
    (person) =>
      !founders.some(
        (founder) => founder.name.toLowerCase() === person.name.toLowerCase(),
      ),
  );
  const named = specialists.filter(
    (entry) => !placeholderNames.has(entry.name.trim().toLowerCase()),
  );
  const departments = specialists.filter((entry) =>
    placeholderNames.has(entry.name.trim().toLowerCase()),
  );

  return (
    <section
      id="team"
      className={`section ${styles.section}`}
      aria-labelledby="team-title"
    >
      <div className="container">
        <h2 id="team-title">Meet the team</h2>
        <p className={styles.intro}>
          The people behind our engineering work and practical IT education.
        </p>
        <ul className={styles.roster} data-team-roster>
          {[
            ...founders,
            ...named.map((entry) => ({
              name: entry.name,
              role: entry.designation,
              bio: entry.bio,
              photo: entry.image_url
                ? localHeadshots[entry.image_url]
                : undefined,
              initials: entry.name
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0])
                .join(""),
            })),
          ].map((person) => (
            <li key={person.name}>
              <div className={styles.avatar} aria-hidden="true">
                {person.photo ? (
                  <Image
                    src={person.photo}
                    alt=""
                    width={256}
                    height={256}
                    sizes="(max-width: 620px) 72px, 112px"
                  />
                ) : (
                  <span>{person.initials}</span>
                )}
              </div>
              <div>
                <h3>{person.name}</h3>
                <p className={styles.role}>{person.role}</p>
                {person.bio && <p className={styles.bio}>{person.bio}</p>}
              </div>
            </li>
          ))}
        </ul>
        {departments.length > 0 && (
          <div className={styles.disciplines}>
            <h3>Specialists and instructors</h3>
            <ul data-team-roster>
              {departments.map((entry) => (
                <li key={entry.id}>
                  <h4>{entry.department}</h4>
                  <p>{entry.designation}</p>
                  {entry.bio && <p className={styles.bio}>{entry.bio}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
