import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPlans } from "@/features/inquiries/plans";
import { formatPlanPrice } from "@/features/inquiries/plan-summary";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";
import { Arrow } from "@/features/landing/components/Arrow";
import {
  getCatalog,
  type ServiceRecord,
} from "@/features/landing/data/catalog";
import { ServiceCatalog } from "@/features/services/ServiceCatalog";
import { Technologies } from "@/features/services/Technologies";

export const metadata: Metadata = {
  title: "Technology & Engineering Services | IT TechFusion Solutions",
  description:
    "Explore software development, cybersecurity, cloud, AI automation and technology support services from IT TechFusion Solutions.",
};

const delivery = [
  ["Discovery", "Review requirements, stakeholders and project context."],
  [
    "Architecture",
    "Agree on architecture, security foundations and milestones.",
  ],
  ["Development", "Build and review the work through short delivery cycles."],
  ["QA & security", "Check functionality, compatibility and security."],
  ["Deploy & care", "Deploy, hand over source code and support the rollout."],
];
const questions = [
  [
    "Project or monthly support?",
    "A project has an agreed scope and delivery plan. Monthly retainers provide ongoing engineering capacity and support.",
  ],
  [
    "Who owns custom software?",
    "Custom code, assets, configurations and repository rights transfer to the client after project milestones and invoice settlement.",
  ],
  [
    "How are security assessments authorized?",
    "Security assessments require written authorization and agreed rules of engagement from the system owner.",
  ],
];

export default async function ServicesPage() {
  const [catalogServices, plans] = await Promise.all([
    getCatalog<ServiceRecord>("services"),
    getPublishedPlans(),
  ]);
  const services = catalogServices.filter((item) => item.is_active === 1);

  return (
    <InteriorLayout>
      <InteriorHero
        title="Technology built for the work ahead."
        description="Software engineering, cybersecurity, cloud delivery and automation for businesses in Pakistan and international markets."
        image="/editorial/heroes/services.webp"
      >
        <div className="interior-hero-actions">
          <a className="pill white" href="#service-catalog">
            Explore services <Arrow />
          </a>
          <Link className="pill white" href="/quote">
            Request a project quote <Arrow />
          </Link>
        </div>
      </InteriorHero>
      <ServiceCatalog services={services} />
      <Technologies />
      <section id="pricing" className="section pricing-section">
        <div className="container">
          <SectionHeading
            title="Ongoing support and monthly plans"
            description="Published monthly packages for businesses that need continued technical support."
          />
          {plans.length > 0 ? (
            <div className="plan-list">
              {plans.map((plan) => (
                <article key={plan.slug}>
                  <div>
                    <h3>{plan.name}</h3>
                    <p>{plan.tagline}</p>
                  </div>
                  <p className="plan-price">
                    <strong>{formatPlanPrice(plan)}</strong>
                  </p>
                  <Link
                    className="plan-cta"
                    href={{ pathname: "/quote", query: { package: plan.slug } }}
                    aria-label={`Choose ${plan.name} plan`}
                  >
                    Choose plan <Arrow diagonal />
                  </Link>
                  {Boolean(plan.features?.length) && (
                    <details className="plan-features">
                      <summary>What’s included</summary>
                      <ul>
                        {plan.features?.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="catalog-empty">
              Current monthly package details are unavailable.{" "}
              <Link href="/quote">Ask about available plans</Link>.
            </p>
          )}
          <p className="pricing-note">
            Fixed-scope projects and standalone security assessments are quoted
            to match the agreed requirements.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            title="From discovery through delivery"
            description="A five-step delivery approach for planning, building and handing over your project."
          />
          <ol className="service-delivery">
            {delivery.map(([title, description]) => (
              <li key={title}>
                <span className="delivery-diamond" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <Link className="textlink" href="/terms#service-delivery">
            Read how we deliver services <Arrow diagonal />
          </Link>
        </div>
      </section>
      <section className="section faq-section">
        <div className="container">
          <SectionHeading title="Common service questions" />
          <div className="faq-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="collaboration-band">
        <div className="container collaboration-copy">
          <div>
            <h2>Tell us what you need to build.</h2>
            <p>
              Share the project scope and the team can discuss the next step.
            </p>
          </div>
          <div className="interior-hero-actions">
            <Link className="pill white" href="/quote">
              Request a quote <Arrow />
            </Link>
            <Link className="studio-link" href="/affiliate-partner">
              Become an affiliate partner <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>
    </InteriorLayout>
  );
}
