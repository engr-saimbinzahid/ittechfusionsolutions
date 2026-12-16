"use client";

import { useEffect, useRef } from "react";

export function FooterGlow() {
  const glow = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = glow.current;
    const footer = layer?.closest("footer");
    if (!layer || !footer) return;
    const preference = matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );

    function hide() {
      layer?.removeAttribute("data-visible");
    }

    footer.addEventListener("pointermove", move, { passive: true });
    footer.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    preference.addEventListener("change", hide);

    function move(event: PointerEvent) {
      if (!layer || !footer || !preference.matches || event.pointerType !== "mouse") return;
      const { left, top } = footer.getBoundingClientRect();
      layer.style.setProperty("--glow-x", `${event.clientX - left}px`);
      layer.style.setProperty("--glow-y", `${event.clientY - top}px`);
      layer.setAttribute("data-visible", "");
    }

    return () => {
      footer.removeEventListener("pointermove", move);
      footer.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      preference.removeEventListener("change", hide);
    };
  }, []);

  return <span ref={glow} className="footer-pointer-glow" aria-hidden="true" />;
}
