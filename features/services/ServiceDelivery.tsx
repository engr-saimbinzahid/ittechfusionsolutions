import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";

const steps = [
  [
    "Initial consultation",
    "We discuss what you are trying to achieve, who will use the work and how your team operates today. Bring any constraints you already know, such as a launch date or a system we need to work with.",
  ],
  [
    "Planning and project assessment",
    "We review the requirements and identify dependencies, risks and open questions. The project scope sets out the proposed approach, milestones, deliverables and how we will assess the work.",
  ],
  [
    "Execution and implementation",
    "The team builds or configures the agreed work in stages. We check it against the scope as it develops, including functional, compatibility or security checks where relevant.",
  ],
  [
    "Progress updates and communication",
    "We use the agreed communication channels to share progress, surface decisions and discuss changes to the plan. We work through requests that affect scope or timing with you before proceeding with them.",
  ],
  [
    "Review, feedback and delivery",
    "We review deliverables with you against the agreed scope, address feedback and coordinate launch or handover. Any documentation, source files or follow-up support are provided as specified in the project agreement.",
  ],
] as const;

export function ServiceDelivery() {
  return (
    <section
      className="service-delivery-guide"
      id="service-delivery"
      aria-labelledby="delivery-guide-title"
    >
      <article className="container article-body">
        <h2 id="delivery-guide-title">How we deliver client projects</h2>
        <p>
          From the first conversation to handover, here is what to expect when
          working with IT TechFusion Solutions. Your project agreement sets the
          scope, deliverables and terms for your engagement.
        </p>
        <ol>
          {steps.map(([title, description]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <Link className="textlink" href="/quote">
          Share your project brief <Arrow diagonal />
        </Link>
      </article>
    </section>
  );
}
