import { RevealTitle } from "@/features/landing/components/RevealTitle";
import type { ReactNode } from "react";
import Image from "next/image";
import { Contact } from "./Contact";
import { Header } from "./Header";
import { LandingMotion } from "./LandingMotion";

export function InteriorLayout({ children }: { children: ReactNode }) {
  return (
    <LandingMotion>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Contact />
    </LandingMotion>
  );
}

export function InteriorHero({
  title,
  description,
  image,
  children,
}: {
  title: string;
  description: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="interior-hero">
      {image && (
        <Image
          className="interior-hero-image"
          src={image}
          alt=""
          fill
          sizes="100vw"
          priority
        />
      )}
      <div className="interior-hero-shade" />
      <div className="container interior-hero-copy">
        <RevealTitle>{title}</RevealTitle>
        <p>{description}</p>
        {children}
      </div>
      <div className="paperedge" aria-hidden="true" />
    </section>
  );
}

export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="sectionhead">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
