import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublishedPlans } from "@/features/inquiries/plans";
import { formatPlanPrice } from "@/features/inquiries/plan-summary";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";
import { Arrow } from "@/features/landing/components/Arrow";
import { ServiceRecord, getCatalog } from "@/features/landing/data/catalog";
import { site } from "@/features/landing/data/content";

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
    "The legacy site states that custom code, assets, configurations and repository rights transfer to the client after project milestones and invoice settlement.",
  ],
  [
    "How are security assessments authorized?",
    "Security assessments require written authorization and agreed rules of engagement from the system owner.",
  ],
];

const illustratedServices = new Set([
  "cybersecurity-services",
  "web-development",
  "full-stack-development",
  "app-development",
  "wordpress-development",
  "devops-services",
  "ai-automation",
  "ai-agent-development",
  "machine-learning",
  "data-analytics",
  "shopify-services",
  "digital-marketing",
  "client-hunting-freelancing",
]);

export default async function ServicesPage() {
  const [allServices, plans] = await Promise.all([
    getCatalog<ServiceRecord>("services"),
    getPublishedPlans(),
  ]);
  const services = allServices.filter((item) => item.is_active === 1);

  return (
    <InteriorLayout>
      <InteriorHero
        title="Technology built for the work ahead."
        description="Software engineering, cybersecurity, cloud delivery and automation for businesses in Pakistan and international markets."
        image="/editorial/heroes/services.webp"
      >
        <a className="pill white" href={"/quote"}>
          Request a project quote <Arrow />
        </a>
      </InteriorHero>
      <section className="section">
        <div className="container">
          <SectionHeading
            title="Technology & engineering services"
            description="Choose a capability to explore with the engineering team."
          />
          <div className="service-catalog">
            {services.map((service) => (
              <article className="service-row" key={service.slug}>
                {illustratedServices.has(service.slug) && (
                  <Image
                    src={`/services/catalog/${service.slug}.webp`}
                    alt=""
                    width={500}
                    height={300}
                    sizes="(max-width:700px) 90vw, (max-width:1000px) 45vw, 30vw"
                  />
                )}
                <div>
                  <p className="catalog-category">{service.category}</p>
                  <h3>{service.title}</h3>
                  <p>{service.short_description}</p>
                  <a
                    className="textlink"
                    href={site + "/services.html#" + service.slug}
                  >
                    Service details <Arrow diagonal />
                  </a>
                </div>
              </article>
            ))}
          </div>
          {services.length === 0 && (
            <p className="catalog-empty">
              Service details are temporarily unavailable. Contact the team for
              current capabilities.
            </p>
          )}
        </div>
      </section>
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
            description="A five-step delivery approach described in the existing service information."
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
          <a className="pill white" href={"/quote"}>
            Request a quote <Arrow />
          </a>
        </div>
      </section>
    </InteriorLayout>
  );
}
