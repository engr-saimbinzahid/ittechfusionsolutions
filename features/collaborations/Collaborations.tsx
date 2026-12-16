import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";
import styles from "./collaborations.module.css";

const collaborators = [
  {
    name: "Skill Orbit Solution",
    logo: "/partners/skill-orbit.jpeg",
    status: "Project delivery",
    description:
      "Collaborates with IT TechFusion Solutions on agreed digital projects across product engineering, infrastructure, security and automation.",
    href: "https://skillorbitsolution.com",
  },
  {
    name: "Skill Spectrum",
    logo: "/partners/skill-spectrum.png",
    href: "https://www.linkedin.com/company/skill-spectrum-pk/",
    status: "Proposed training collaboration",
    description:
      "A proposal for hands-on training, industry mentorship and student capstone projects.",
  },
  {
    name: "iSeeWaves (Private) Limited",
    logo: "/partners/isee-waves.jpeg",
    href: "https://iseewaves.pk/",
    status: "Collaboration agreement",
    description:
      "An agreement focused on professional learning, cybersecurity awareness, AI technology and technical development.",
  },
];

export function Collaborations() {
  return (
    <section className="partner-band" id="collaborations" aria-labelledby="collaborators-title">
      <div className="container">
        <h2 id="collaborators-title">Our collaborators</h2>
        <ul className={styles.grid}>
          {collaborators.map(({ name, logo, status, description, href }) => (
            <li key={name} className={styles.card}>
              <div className={styles.logo}>
                <Image src={logo} alt="" fill sizes="(max-width: 720px) 80vw, 25vw" />
              </div>
              <h3>{name}</h3>
              <p className={styles.status}>{status}</p>
              <p>{description}</p>
              <a href={href}>Visit {name} <Arrow diagonal /></a>
            </li>
          ))}
        </ul>
        <Link href="/affiliate-partner" className="pill white">
          Become an affiliate partner <Arrow />
        </Link>
      </div>
    </section>
  );
}
