import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";

const areas = [
  [
    "Product engineering",
    "Web and mobile applications, WordPress, WooCommerce, and user experience design.",
  ],
  [
    "Infrastructure & security",
    "Cloud, hosting, DevOps, and authorized cybersecurity assessments.",
  ],
  [
    "Automation & growth",
    "AI workflows, data reporting, search optimization, and digital marketing.",
  ],
] as const;

const educationCollaborations = [
  {
    name: "iSeeWaves (Private) Limited",
    status: "Collaboration agreement",
    description:
      "An agreement focused on professional learning, cybersecurity awareness, AI technology and technical development.",
  },
  {
    name: "Skill Spectrum",
    status: "Proposed training collaboration",
    description:
      "A proposal for hands-on training, industry mentorship and student capstone projects.",
  },
] as const;

export function Collaborations() {
  return (
    <section
      className="partner-band"
      id="collaborations"
      aria-labelledby="collaborators-title"
    >
      <div className="container">
        <div className="split collaborator-feature">
          <div>
            <h2 id="collaborators-title">Our collaborators</h2>
            <h3>Skill Orbit Solution</h3>
            <p>
              IT TechFusion Solutions and Skill Orbit Solution collaborate on
              agreed technology projects, combining expertise to deliver digital
              services for clients.
            </p>
            <p className="collaboration-scope">
              The collaboration covers project delivery. Training and student
              enrollment are handled separately.
            </p>
            <div className="collaborator-actions">
              <a href="https://skillorbitsolution.com" className="pill white">
                Visit Skill Orbit Solution <Arrow diagonal />
              </a>
              <Link href="/affiliate-partner" className="studio-link">
                Become an affiliate partner ↗
              </Link>
            </div>
          </div>
          <Image
            src="/landing/hero_ai_automation.webp"
            alt=""
            width={860}
            height={480}
            sizes="(max-width: 760px) 90vw, 43vw"
          />
        </div>
        <dl className="collaboration-areas">
          {areas.map(([title, detail]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <div className="education-collaborations">
          {educationCollaborations.map(({ name, status, description }) => (
            <article key={name}>
              <h3>{name}</h3>
              <p className="collaboration-status">{status}</p>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
