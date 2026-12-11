"use client";
import { useRef, useState, useEffect, type ReactNode } from "react";
export function PartnerRail({ children }: { children: ReactNode }) {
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
  function move(direction: number) {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({
      left: direction * el.clientWidth * 0.8,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <>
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
      </div>
    </>
  );
}
