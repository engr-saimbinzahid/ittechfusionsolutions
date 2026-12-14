"use client";
import { RevealTitle } from "@/features/landing/components/RevealTitle";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { pathways } from "../data/content";
import { Arrow } from "./Arrow";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pathway", {
          y: 16,
          opacity: 0.7,
          duration: 0.55,
          stagger: 0.09,
          ease: "power3.out",
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} className="hero">
      <Image
        className="heroimage"
        src="/landing/hero_cyber_soc.webp"
        alt=""
        fill
        priority
        sizes="100vw"
      />
      <div className="heroinner">
        <RevealTitle>{"IT TechFusion Solutions"}</RevealTitle>
        <p className="tagline">Learn. Build. Grow.</p>
        <p className="intro">
          Technology services and practical IT education. <br />
          Based in Multan, working with businesses and learners worldwide.
        </p>
        <div className="pathways">
          {pathways.map((item) => (
            <article className="pathway" key={item.title}>
              <p className="category">{item.category}</p>
              <h2>{item.title}</h2>
              <strong>{item.focus}</strong>
              <p className="topics">{item.topics}</p>
              <Link href={item.href}>
                {item.action}
                <Arrow />
              </Link>
            </article>
          ))}
        </div>
      </div>
      <div className="paperedge" aria-hidden="true" />
    </section>
  );
}
