import { chiefExecutive, coFounder } from "@/features/landing/data/content";
import { getCatalog } from "@/features/landing/data/catalog";
import { referenceRoster } from "./reference-roster";
import styles from "./team.module.css";

interface TeamEntry {
  name: string;
  designation: string;
  bio: string | null;
}

const placeholderNames = new Set([
  "lead developer",
  "security specialist",
  "senior instructor",
  "ai engineer",
  "devops specialist",
]);

export async function TeamSection() {
  const roster = await getCatalog<TeamEntry>("team");
  const listed = [
    {
      name: chiefExecutive.name,
      role: chiefExecutive.role,
      focus: chiefExecutive.description,
    },
    { name: coFounder.name, role: coFounder.role, focus: null },
    ...referenceRoster,
  ];
  const experienceNames = new Set([
    ...listed.map(({ name }) => name.toLowerCase()),
    "muhammad saim bin zahid",
  ]);
  const named = new Map(
    roster
      .filter((entry) => !placeholderNames.has(entry.name.trim().toLowerCase()))
      .map((entry) => [entry.name.trim().toLowerCase(), entry]),
  );
  const people = listed.map<{
    name: string;
    role: string;
    focus: string | null;
  }>((person) => {
    const key = person.name.toLowerCase();
    const entry = named.get(key);
    named.delete(key);
    return {
      ...person,
      role: entry?.designation || person.role,
      focus: entry?.bio || person.focus,
    };
  });
  for (const entry of named.values()) {
    people.push({
      name: entry.name.trim(),
      role: entry.designation,
      focus: entry.bio,
    });
  }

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
          {people.map((person) => (
            <li key={person.name}>
              <h3>{person.name}</h3>
              <p className={styles.role}>{person.role}</p>
              {experienceNames.has(person.name.toLowerCase()) && (
                <p className={styles.experience}>
                  3–4 years of industry experience
                </p>
              )}
              {person.focus && <p className={styles.bio}>{person.focus}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
