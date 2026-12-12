"use client";
import { useRef, useState, useEffect, type ReactNode } from "react";
export function PartnerRail({ children }: { children: ReactNode }) {
  const group = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ first: true, last: false });
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () =>
      setEdges({
        first: el.scrollLeft < 2,
        last: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);
  useEffect(() => {
    const el = rail.current;
    if (!el || paused) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    const timer = window.setInterval(() => {
      if (
        !visible ||
        document.hidden ||
        media.matches ||
        group.current?.matches(":hover, :focus-within")
      )
        return;
      const max = el.scrollWidth - el.clientWidth;
      if (max < 2) return;
      if (el.scrollLeft >= max - 2) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        moveByCard(el, 1);
      }
    }, 3600);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [paused]);

  function move(direction: number) {
    if (rail.current) moveByCard(rail.current, direction);
  }
  return (
    <div ref={group}>
      <div
        className="partner-reel"
        ref={rail}
        id="partner-list"
        role="region"
        tabIndex={0}
        aria-label="Collaboration partners"
      >
        {children}
      </div>
      <div className="rail-controls">
        <button
          type="button"
          aria-controls="partner-list"
          aria-label="Previous partners"
          disabled={edges.first}
          onClick={() => move(-1)}
        >
          ←
        </button>
        <button
          type="button"
          aria-controls="partner-list"
          aria-label="Next partners"
          disabled={edges.last}
          onClick={() => move(1)}
        >
          →
        </button>
        <button
          className="rail-pause"
          type="button"
          aria-controls="partner-list"
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
    </div>
  );
}

function moveByCard(rail: HTMLDivElement, direction: number) {
  const first = rail.firstElementChild;
  if (!first) return;
  const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
  rail.scrollBy({
    left: direction * (first.getBoundingClientRect().width + gap),
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
