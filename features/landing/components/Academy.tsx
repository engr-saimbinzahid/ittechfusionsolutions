import Link from "next/link";
import { TrainingLaptop } from "./TrainingLaptop";
import { site } from "../data/content";
import { Arrow } from "./Arrow";
export function Academy() {
  return (
    <section className="section" id="academy">
      <div className="container split">
        <TrainingLaptop />
        <div>
          <h2>
            Learn by doing, inside the <em>IT academy</em>
          </h2>
          <p>
            Build a web application, work through a cybersecurity lab or develop
            a data portfolio with guidance from practitioners. Study online or
            in Multan.
          </p>
          <a className="pill" href={"/academy"}>
            Explore courses <Arrow />
          </a>
          <div className="subnav">
            <a href={site + "/workshops.html"}>Workshops</a>
            <Link href="/diplomas">Diploma programs</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
