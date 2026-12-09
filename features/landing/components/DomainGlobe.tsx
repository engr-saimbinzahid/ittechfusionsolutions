import Image from "next/image";
import { Vector3 } from "three";

// Project a Fibonacci sphere once on the server. The illustration also works without WebGL.
const points = Array.from({ length: 640 }, (_, index) => {
  const y = 1 - (2 * (index + 0.5)) / 640;
  const radius = Math.sqrt(1 - y * y);
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  return new Vector3(radius * Math.cos(angle), y, radius * Math.sin(angle));
}).sort((a, b) => a.z - b.z);
export function DomainGlobe() {
  return (
    <div className="domain-globe" aria-hidden="true">
      <svg viewBox="0 0 240 240">
        <circle cx="120" cy="120" r="108" fill="#f2f7fc" />
        {points.map(({ x, y, z }, i) => (
          <circle
            key={i}
            cx={120 + x * 107}
            cy={120 + y * 107}
            r={1.5 + (z + 1) * 0.65}
            fill={
              ["#256192", "#77ade9", "#375687", "#dc7c56", "#6c8fbd"][i % 5]
            }
            opacity={0.5 + (z + 1) * 0.24}
          />
        ))}
      </svg>
      <Image src="/landing/emblem.webp" alt="" width={100} height={52} />
    </div>
  );
}
