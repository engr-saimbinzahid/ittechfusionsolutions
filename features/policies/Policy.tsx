import type { ReactNode } from "react";
import { RevealTitle } from "@/features/landing/components/RevealTitle";
import { InteriorLayout } from "@/features/landing/components/InteriorLayout";
type Document = {
  title: string;
  updated: string;
  sections: { title: string; html: string }[];
};
export function Policy({
  document: doc,
  children,
}: {
  document: Document;
  children?: ReactNode;
}) {
  return (
    <InteriorLayout>
      <article className="container policy-page">
        <header>
          <RevealTitle>{doc.title}</RevealTitle>
          <p>{doc.updated}</p>
        </header>
        <div className="policy-grid">
          <nav aria-label="On this page">
            <h2>Contents</h2>
            {doc.sections.map((s, i) => (
              <a key={s.title} href={"#section-" + (i + 1)}>
                {s.title}
              </a>
            ))}
          </nav>
          <div>
            {doc.sections.map((s, i) => (
              <section key={s.title} id={"section-" + (i + 1)}>
                <h2>{s.title}</h2>
                {/* Local, reviewed markup copied from the client's policy document. */}
                <div dangerouslySetInnerHTML={{ __html: s.html }} />
              </section>
            ))}
          </div>
        </div>
      </article>
      {children}
    </InteriorLayout>
  );
}
