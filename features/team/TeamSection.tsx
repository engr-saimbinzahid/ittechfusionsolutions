import { staffProfiles } from "./staff-profiles";
import styles from "./team.module.css";

export function TeamSection() {
  return (
    <section
      id="team"
      className={`section ${styles.section}`}
      aria-labelledby="team-title"
    >
      <div className="container">
        <div className={styles.heading}>
          <h2 id="team-title">Meet the team</h2>
          <p className={styles.intro}>
            The people behind our engineering work and practical IT education.
          </p>
        </div>
        <ul className={styles.roster} data-team-roster>
          {staffProfiles.map((person) => (
            <li key={person.name} className={styles.profile}>
              <div className={styles.identity}>
                <span className={styles.initials} aria-hidden="true">
                  {person.name
                    .split(" ")
                    .filter(Boolean)
                    .slice(0, 3)
                    .map((part) => part[0])
                    .join("")}
                </span>
                <div>
                  <h3>{person.name}</h3>
                  <p className={styles.role}>{person.role}</p>
                </div>
              </div>
              {person.experience && (
                <p className={styles.experience}>{person.experience}</p>
              )}
              <p className={styles.bio}>{person.focus}</p>
              {person.links && (
                <div className={styles.links}>
                  {person.links.map(({ label, href }) => (
                    <a
                      href={href}
                      key={href}
                      aria-label={`${person.name} on ${label}`}
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
