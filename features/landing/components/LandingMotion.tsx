"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function LandingMotion({
  children,
  containerId,
}: {
  children: ReactNode;
  containerId?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const page = root.current;
        if (!page) return;
        const laptop = page.querySelector(".laptop");
        if (laptop) {
          gsap.fromTo(
            laptop.querySelector(".screen"),
            { rotationX: -85 },
            {
              rotationX: 0,
              ease: "none",
              scrollTrigger: {
                trigger: laptop,
                start: "top 94%",
                end: "center 53%",
                scrub: 0.18,
              },
            },
          );
        }

        const stages = Array.from(
          page.querySelectorAll<HTMLElement>(".stages li"),
        );
        stages.forEach((stage, index) => {
          // Tiles sharing a row enter in order. Wrapped rows wait until they come into view.
          const positionInRow =
            index -
            stages.findIndex((other) => other.offsetTop === stage.offsetTop);
          gsap.from(stage.querySelector(".tile"), {
            y: 22,
            scale: 0.75,
            opacity: 0.06,
            duration: 0.5,
            delay: positionInRow * 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: stage, start: "top 88%", once: true },
          });
        });

        const partners = page.querySelector(".partner-reel");
        if (partners)
          gsap.from(partners.children, {
            y: 12,
            opacity: 0.65,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: partners, start: "top 94%", once: true },
          });

        const visible = new Set<Element>();
        const update = () =>
          visible.forEach((element) =>
            element.toggleAttribute("data-animating", !document.hidden),
          );
        const observer = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else {
              visible.delete(entry.target);
              entry.target.removeAttribute("data-animating");
            }
          }
          update();
        });
        page
          .querySelectorAll(".domain-globe, .contactbox, footer")
          .forEach((el) => observer.observe(el));
        document.addEventListener("visibilitychange", update);
        return () => {
          observer.disconnect();
          document.removeEventListener("visibilitychange", update);
          visible.forEach((el) => el.removeAttribute("data-animating"));
        };
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} id={containerId}>
      {children}
    </div>
  );
}
