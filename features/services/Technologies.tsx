import Image from "next/image";
import { SectionHeading } from "@/features/landing/components/InteriorLayout";
import { technologyGroups } from "./categories";

export function Technologies() {
  return (
    <section id="technologies" className="section technologies">
      <div className="container">
        <SectionHeading
          title="Tools & technologies"
          description="A selection of the tools behind our engineering services and applied training. The stack depends on the project."
        />
        <div className="technology-groups">
          {technologyGroups.map(({ title, tools }) => (
            <section key={title}>
              <h3>{title}</h3>
              <ul>
                {tools.map(({ name, icon, use }) => (
                  <li key={name}>
                    <Image
                      src={`/technologies/${icon}.svg`}
                      alt=""
                      width={25}
                      height={25}
                      unoptimized
                    />
                    <span>
                      <strong>{name}</strong>
                      <small>{use}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
