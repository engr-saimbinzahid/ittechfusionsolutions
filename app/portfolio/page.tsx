import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";
import { ProjectRecord, getCatalog } from "@/features/landing/data/catalog";
import { site } from "@/features/landing/data/content";

export const metadata: Metadata = {
  title: "Portfolio | IT TechFusion Solutions",
  description:
    "Explore selected software, e-commerce and digital projects from IT TechFusion Solutions.",
};

const images: Record<string, string> = {
  "high-converting-woocommerce-apparel": "woocommerce-apparel",
  "uk-brand-tiktok-growth-campaign": "social-campaign",
  "tech-channel-youtube-seo-scale": "video-search",
};
const capabilityLinks = [
  [
    "Software & web",
    "Explore web and software engineering services.",
    "software",
  ],
  ["Commerce", "See engineering services for online stores.", "commerce"],
  [
    "Digital growth",
    "Learn about search, campaigns, and digital growth services.",
    "growth",
  ],
];

export default async function PortfolioPage() {
  const records = await getCatalog<ProjectRecord>("projects");
  const projects = records.filter(
    (project) =>
      project.is_featured === 1 &&
      !project.short_description
        .toLowerCase()
        .startsWith("sample project entry"),
  );

  return (
    <InteriorLayout>
      <InteriorHero
        title="Selected work across technology and digital delivery."
        description="Explore work published by IT TechFusion Solutions across commerce, web, and digital growth."
        image="/editorial/heroes/portfolio.webp"
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            title="Selected projects"
            description="Published project records from the current portfolio catalog."
          />
          {projects.length > 0 ? (
            <div className="portfolio-grid">
              {projects.map((project) => (
                <article className="portfolio-project" key={project.slug}>
                  {images[project.slug] && (
                    <div className="portfolio-image">
                      <Image
                        src={`/editorial/portfolio/${images[project.slug]}.webp`}
                        alt=""
                        width={720}
                        height={440}
                        sizes="(max-width:680px) 90vw, (max-width:1000px) 46vw, 32vw"
                      />
                    </div>
                  )}
                  <div className="portfolio-copy">
                    <p className="catalog-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p>{project.short_description}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="catalog-empty">
              Published project examples are temporarily unavailable.{" "}
              <a href={site + "/projects.html"}>Visit the project catalog</a>.
            </p>
          )}
        </div>
      </section>
      <section className="section capabilities-section">
        <div className="container">
          <SectionHeading title="Explore by capability" />
          <div className="capability-links">
            {capabilityLinks.map(([title, description, category], index) => (
              <Link href={`/services#category-${category}`} key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
          <Link className="textlink" href="/services#technologies">
            Explore our tools and technologies ↗
          </Link>
        </div>
      </section>
      <section className="collaboration-band">
        <div className="container collaboration-copy">
          <div>
            <h2>Have a project in mind?</h2>
            <p>
              Share the project context and discuss a suitable delivery path.
            </p>
          </div>
          <a className="pill white" href={"/quote"}>
            Start a conversation
          </a>
        </div>
      </section>
    </InteriorLayout>
  );
}
