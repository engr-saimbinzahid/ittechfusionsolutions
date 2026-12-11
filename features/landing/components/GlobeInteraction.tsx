"use client";
import { useRef, type ReactNode, type PointerEvent } from "react";
// The torus is projected by Three.js on the server. Tilt its plane under the pointer.
export function GlobeInteraction({ children }: { children: ReactNode }) {
  const plane = useRef<HTMLDivElement>(null);
  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (
      e.pointerType !== "mouse" ||
      !plane.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5,
      y = (e.clientY - box.top) / box.height - 0.5;
    plane.current.style.transform = `perspective(480px) rotateX(${-y * 28}deg) rotateY(${x * 32}deg)`;
  }
  return (
    <div
      className="domain-globe"
      aria-hidden="true"
      onPointerMove={tilt}
      onPointerLeave={() => plane.current?.style.removeProperty("transform")}
    >
      <div ref={plane} className="globe-plane">
        {children}
      </div>
    </div>
  );
}
