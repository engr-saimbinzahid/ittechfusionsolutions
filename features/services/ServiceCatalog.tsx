import Image from "next/image";
import Link from "next/link";
import type { ServiceRecord } from "@/features/landing/data/catalog";
import { Arrow } from "@/features/landing/components/Arrow";
import { SectionHeading } from "@/features/landing/components/InteriorLayout";
import { serviceCategories } from "./categories";

const catalogArtwork = new Set<string>(
  serviceCategories.flatMap(({ slugs }) => slugs),
);
const defaultArtwork = "/editorial/heroes/services.webp";

function artwork(slug: string) {
  return catalogArtwork.has(slug)
    ? `/services/catalog/${slug}.webp`
    : defaultArtwork;
}

export function ServiceCatalog({ services }: { services: ServiceRecord[] }) {
  const groups = serviceCategories
    .map(({ id, title, description, slugs }) => ({
      id,
      title,
      description,
      items: slugs.flatMap((slug) =>
        services.filter((service) => service.slug === slug),
      ),
    }))
    .filter(({ items }) => items.length > 0);
  const ungrouped = services.filter(({ slug }) => !catalogArtwork.has(slug));

  if (ungrouped.length) {
    groups.push({
      id: "additional",
      title: "Additional services",
      description: "More ways to work with the team.",
      items: ungrouped,
    });
  }

  return (
    <section id="service-catalog" className="section">
      <div className="container">
        <SectionHeading
          title="Explore our services"
          description="Find the capability you need and see what the work can include."
        />
        <nav className="service-category-grid" aria-label="Service categories">
          {groups.map(({ id, title, description, items }) => (
            <a key={id} href={`#category-${id}`}>
              <Image
                src={artwork(items[0].slug)}
                alt=""
                width={560}
                height={240}
                sizes="(max-width: 640px) 90vw, (max-width: 940px) 45vw, 30vw"
              />
              <span>
                <strong>{title}</strong>
                <Arrow diagonal />
              </span>
              <p>{description}</p>
            </a>
          ))}
          <Link href="/diplomas">
            <Image
              src="/editorial/academy/training-lab.webp"
              alt=""
              width={560}
              height={240}
              sizes="(max-width: 640px) 90vw, (max-width: 940px) 45vw, 30vw"
            />
            <span>
              <strong>Training & diplomas</strong>
              <Arrow diagonal />
            </span>
            <p>Explore applied learning and the two-year diploma pathway.</p>
          </Link>
        </nav>
        {!groups.length && (
          <p className="catalog-empty">
            Service details are temporarily unavailable.{" "}
            <Link href="/contact">Ask the team about current services.</Link>
          </p>
        )}
        {groups.map(({ id, title, description, items }) => (
          <section
            className="service-group"
            key={id}
            id={`category-${id}`}
            aria-labelledby={`title-${id}`}
          >
            <h3 id={`title-${id}`}>{title}</h3>
            <p>{description}</p>
            <div className="service-catalog service-group-grid">
              {items.map((service) => (
                <article
                  className="service-row"
                  id={service.slug}
                  key={service.slug}
                >
                  <Image
                    src={artwork(service.slug)}
                    alt=""
                    width={500}
                    height={300}
                    sizes="(max-width: 640px) 90vw, (max-width: 940px) 45vw, 30vw"
                  />
                  <div>
                    <p className="catalog-category">{service.category}</p>
                    <h4>{service.title}</h4>
                    <p>{service.short_description}</p>
                    <details>
                      <summary>Explore {service.title}</summary>
                      {service.full_description &&
                        service.full_description !==
                          service.short_description && (
                          <p>{service.full_description}</p>
                        )}
                      <ServiceList
                        title="Capabilities"
                        items={service.features}
                      />
                      <ServiceList
                        title="Typical deliverables"
                        items={service.deliverables}
                      />
                      <Link className="textlink" href="/quote">
                        Request a quote <Arrow diagonal />
                      </Link>
                    </details>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function ServiceList({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <h5>{title}</h5>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
