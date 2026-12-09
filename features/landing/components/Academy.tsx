import Image from "next/image";
import { site } from "../data/content";
import { Arrow } from "./Arrow";
export function Academy() {
  return (
    <section className="section" id="academy">
      <div className="container split">
        <div className="laptop">
          <div className="screen">
            <Image
              src="/landing/card_training_lab.webp"
              alt="Computer workstations in a technical training lab"
              width={740}
              height={535}
              sizes="(max-width:760px) 90vw, 45vw"
            />
          </div>
          <div className="base" />
        </div>
        <div>
          <h2>
            Learn by doing, inside the <em>IT academy</em>
          </h2>
          <p>
            Build a web application, work through a cybersecurity lab or develop
            a data portfolio with guidance from practitioners. Study online or
            in Multan.
          </p>
          <a className="pill" href={site + "/courses.html"}>
            Explore courses <Arrow />
          </a>
          <div className="subnav">
            <a href={site + "/workshops.html"}>Workshops</a>
            <a href={site + "/diplomas.html"}>Diploma programs</a>
          </div>
        </div>
      </div>
    </section>
  );
}
