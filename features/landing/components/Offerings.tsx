"use client";
import Image from "next/image";
import { useState } from "react";
import { offerings } from "../data/content";
import { Arrow } from "./Arrow";
export function Offerings() {
  const [selected, select] = useState(0);
  const offer = offerings[selected];
  return (
    <section className="section container" id="solutions">
      <div className="sectionhead">
        <h2>Explore our solutions</h2>
        <div className="switcher" role="group" aria-label="Choose a solution">
          {offerings.map((item, i) => (
            <button
              type="button"
              key={item.label}
              aria-pressed={i === selected}
              onClick={() => select(i)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="split offer" aria-live="polite">
        <div>
          <h3>{offer.title}</h3>
          <p>{offer.description}</p>
          <ul>
            {offer.details.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <a className="pill" href={"/" + offer.url}>
            {offer.action}
            <Arrow />
          </a>
        </div>
        <Image
          key={offer.image}
          src={"/services/" + offer.image + ".webp"}
          alt=""
          width={740}
          height={500}
          sizes="(max-width:620px) 92vw, 43vw"
        />
      </div>
    </section>
  );
}
