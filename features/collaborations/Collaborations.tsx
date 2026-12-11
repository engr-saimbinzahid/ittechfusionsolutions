import Image from "next/image";
import { getCatalog } from "@/features/landing/data/catalog";
import { site } from "@/features/landing/data/content";
interface Partner {
  name: string;
  slug: string;
  category: string;
  logo_url: string;
  is_active: number;
  has_permission: number;
}
const approvedFiles = new Set([
  "nexus-cloud.svg",
  "cybershield.svg",
  "apex-academy.svg",
  "quantum-software.svg",
  "alpha-ventures.svg",
  "horizon-devops.svg",
]);
export async function Collaborations() {
  const partners = (await getCatalog<Partner>("partners")).filter(
    (p) => p.is_active === 1 && p.has_permission === 1,
  );
  if (!partners.length) return null;
  return (
    <section className="partner-band">
      <div className="container">
        <div className="partner-heading">
          <h2>Collaborations</h2>
          <a href={site + "/partners"}>Partner directory ↗</a>
        </div>
        <div
          className="partner-reel"
          tabIndex={0}
          aria-label="Collaboration partners"
        >
          {partners.map((p) => {
            const file = p.logo_url?.split("/").pop();
            return (
              <a
                key={p.slug}
                href={site + "/partners"}
                aria-label={p.name + " — " + p.category}
              >
                {file && approvedFiles.has(file) ? (
                  <Image
                    src={"/partners/" + file}
                    alt={p.name}
                    width={240}
                    height={60}
                  />
                ) : (
                  <strong>{p.name}</strong>
                )}
                <small>{p.category}</small>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
