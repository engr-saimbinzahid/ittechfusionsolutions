"use client";

import { useEffect, useRef } from "react";

const svgNamespace = "http://www.w3.org/2000/svg";
const colorsOnLight = ["#17616b", "#5b378e", "#244e93", "#93376e"];
const colorsOnDark = ["#62cdd3", "#a58bec", "#7eaafa", "#e68fc9"];

const spiralPath = Array.from({ length: 65 }, (_, index) => {
  const angle = (index * Math.PI) / 16;
  const radius = 1 + index / 6;
  const x = 16 + Math.cos(angle) * radius;
  const y = 16 + Math.sin(angle) * radius;
  return `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
}).join(" ");

export function CursorTrail() {
  const trail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trail.current) return;
    return bindCursorTrail(trail.current);
  }, []);

  return <div ref={trail} className="cursor-trail" aria-hidden="true" />;
}

function bindCursorTrail(layer: HTMLDivElement) {
  const preference = matchMedia(
    "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  let lastSpawn = -Infinity;

  function spawn(event: PointerEvent) {
    if (!preference.matches || event.pointerType !== "mouse" || document.hidden)
      return;
    const now = performance.now();
    if (now - lastSpawn < 60 || layer.childElementCount >= 13) return;
    lastSpawn = now;

    const size = 20 + Math.random() * 13;
    const rotation = Math.random() * 360;
    const direction = Math.random() < 0.5 ? -1 : 1;
    const drift = (Math.random() - 0.5) * 26;

    const spiral = document.createElementNS(svgNamespace, "svg");
    spiral.setAttribute("viewBox", "0 0 32 32");
    spiral.setAttribute("width", String(size));
    spiral.setAttribute("height", String(size));
    spiral.style.left = `${event.clientX - size / 2 + drift / 2}px`;
    spiral.style.top = `${event.clientY - size / 2 + (Math.random() - 0.5) * 12}px`;

    const path = document.createElementNS(svgNamespace, "path");
    const onDarkSurface =
      event.target instanceof Element &&
      getComputedStyle(event.target)
        .getPropertyValue("--cursor-tone")
        .trim() === "bright";
    const colors = onDarkSurface ? colorsOnDark : colorsOnLight;
    path.setAttribute("d", spiralPath);
    path.setAttribute("fill", "none");
    path.setAttribute(
      "stroke",
      colors[Math.floor(Math.random() * colors.length)],
    );
    path.setAttribute("stroke-width", "1.8");
    path.setAttribute("stroke-linecap", "round");
    spiral.append(path);
    layer.append(spiral);

    const animation = spiral.animate(
      [
        {
          opacity: 0,
          transform: `rotate(${rotation}deg) scale(.4,${direction * 0.4})`,
        },
        { opacity: 0.85, offset: 0.22 },
        {
          opacity: 0,
          transform: `translate(${drift}px, -17px) rotate(${rotation + direction * 95}deg) scale(1.18,${direction * 1.18})`,
        },
      ],
      {
        duration: 460 + Math.random() * 240,
        easing: "cubic-bezier(.18,.63,.32,1)",
      },
    );

    animation.onfinish = () => spiral.remove();
  }

  function clear() {
    layer
      .getAnimations({ subtree: true })
      .forEach((animation) => animation.cancel());
    layer.replaceChildren();
  }

  window.addEventListener("pointermove", spawn, { passive: true });
  window.addEventListener("blur", clear);
  document.addEventListener("visibilitychange", clear);
  preference.addEventListener("change", clear);

  return () => {
    clear();
    window.removeEventListener("pointermove", spawn);
    window.removeEventListener("blur", clear);
    document.removeEventListener("visibilitychange", clear);
    preference.removeEventListener("change", clear);
  };
}
