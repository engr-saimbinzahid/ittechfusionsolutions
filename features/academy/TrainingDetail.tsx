import Link from "next/link";
import { Arrow } from "@/features/landing/components/Arrow";
import { InteriorHero } from "@/features/landing/components/InteriorLayout";
import { trainingArtwork, type TrainingKind } from "./catalog";

type TrainingSection = {
  title: string;
  items?: string[];
  ordered?: boolean;
};

export function TrainingDetail({
  kind,
  slug,
  title,
  category,
  description,
  facts,
  sections,
  closed = false,
}: {
  kind: TrainingKind;
  slug: string;
  title: string;
  category: string;
  description: string;
  facts: readonly (readonly [string, string | null | undefined])[];
  sections: TrainingSection[];
  closed?: boolean;
}) {
  const action =
    kind === "course"
      ? "Ask about enrollment"
      : closed
        ? "Ask about the next cohort"
        : "Ask about registration";

  return (
    <>
      <InteriorHero
        title={title}
        description={description}
        image={trainingArtwork(category, slug)}
      >
        <div className="interior-hero-actions">
          <Link
            className="pill white"
            href={{
              pathname: "/contact",
              query: { topic: kind, training: slug },
            }}
          >
            {action} <Arrow />
          </Link>
          <Link className="pill white" href={`/academy#${kind}s`}>
            Back to {kind}s
          </Link>
        </div>
      </InteriorHero>
      <section className="section">
        <div className="container training-detail-grid">
          <aside className="training-facts" aria-label={`${kind} at a glance`}>
            <h2>At a glance</h2>
            <dl>
              {facts.map(
                ([label, text]) =>
                  text && (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{text}</dd>
                    </div>
                  ),
              )}
            </dl>
          </aside>
          <div className="training-outline">
            {sections.map(({ title: label, items, ordered }) => {
              if (!items?.length) return null;
              const List = ordered ? "ol" : "ul";
              return (
                <section key={label}>
                  <h2>{label}</h2>
                  <List>
                    {items.map((item, index) => (
                      <li key={`${index}-${item}`}>{item}</li>
                    ))}
                  </List>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
