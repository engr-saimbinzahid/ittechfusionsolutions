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
      media.add("(prefers-reduced-motion: no-preference)", (context) => {
        const page = root.current;
        if (!page) return;
        const hero = page.querySelector(".interior-hero");
        const backdrop = hero?.querySelector(".interior-hero-image");
        if (hero && backdrop) {
          gsap.fromTo(
            backdrop,
            { scale: 1.075, yPercent: 0 },
            {
              scale: 1.075,
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        const groups = page.querySelectorAll(
          ".editorial-grid, .learning-formats, .capability-links, .plan-list, .faq-list, .workshop-list, .policy-grid nav, #openings, [data-team-roster]",
        );
        groups.forEach((group) => {
          const items = Array.from(group.children).filter((item) =>
            item.matches("article, details, a, li"),
          );
          if (!items.length) return;
          ScrollTrigger.batch(items, {
            start: "top 96%",
            once: true,
            onEnter: (batch) =>
              context.add(() => {
                gsap.fromTo(
                  batch,
                  { y: 10, opacity: 0.78 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.46,
                    stagger: { amount: 0.18 },
                    ease: "power2.out",
                    clearProps: "transform,opacity",
                  },
                );
              }),
          });
        });

        page.querySelectorAll(".laptop").forEach((laptop) => {
          const screen = laptop.querySelector(".screen");
          if (!screen) return;
          gsap.fromTo(
            screen,
            { rotationX: -82 },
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
        });

        gsap.utils
          .toArray<HTMLElement>(
            ".service-row img, .course-row img, .portfolio-image",
            page,
          )
          .forEach((poster) => {
            const card = poster.closest<HTMLElement>("article");
            if (!card || !card.parentElement) return;
            const row = Array.from(card.parentElement.children).filter(
              (item) =>
                item instanceof HTMLElement &&
                item.offsetTop === card.offsetTop,
            );
            gsap.fromTo(
              poster,
              {
                clipPath: "inset(0% 0% 15% 0% round 8px)",
                opacity: 0.55,
                y: 27,
                rotationX: -12,
                transformPerspective: 900,
              },
              {
                clipPath: "inset(0% 0% 0% 0% round 8px)",
                opacity: 1,
                y: 0,
                rotationX: 0,
                duration: 0.72,
                delay: Math.min(row.indexOf(card) * 0.09, 0.18),
                ease: "power3.out",
                clearProps: "clipPath,transform,opacity",
                scrollTrigger: { trigger: card, start: "top 92%", once: true },
              },
            );
          });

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

        const magnetic = Array.from(
          page.querySelectorAll<HTMLElement>(
            ".navquote, .hero .pathway a, .interior-hero .pill",
          ),
        );
        const leave = (event: PointerEvent) => {
          if (event.currentTarget instanceof HTMLElement) {
            event.currentTarget.style.removeProperty("--arrow-x");
            event.currentTarget.style.removeProperty("--arrow-y");
          }
        };
        const move = (event: PointerEvent) => {
          const target = event.currentTarget;
          if (event.pointerType !== "mouse" || !(target instanceof HTMLElement))
            return;
          const rect = target.getBoundingClientRect();
          target.style.setProperty(
            "--arrow-x",
            `${((event.clientX - rect.left) / rect.width - 0.5) * 10}px`,
          );
          target.style.setProperty(
            "--arrow-y",
            `${((event.clientY - rect.top) / rect.height - 0.5) * 6}px`,
          );
        };
        magnetic.forEach((target) => {
          target.addEventListener("pointermove", move, { passive: true });
          target.addEventListener("pointerleave", leave);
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
          .querySelectorAll(
            ".domain-globe, .contactbox, .contact-surface, footer",
          )
          .forEach((el) => observer.observe(el));
        document.addEventListener("visibilitychange", update);
        return () => {
          magnetic.forEach((target) => {
            target.removeEventListener("pointermove", move);
            target.removeEventListener("pointerleave", leave);
            target.style.removeProperty("--arrow-x");
            target.style.removeProperty("--arrow-y");
          });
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
