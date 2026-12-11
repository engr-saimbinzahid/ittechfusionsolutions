import { Vector3 } from "three";
import { GlobeInteraction } from "./GlobeInteraction";

const tubeRadius = 24;
const ringRadius = 78;
const tilt = new Vector3(1, 0, 0);
const palette = ["#16759b", "#5fa5d2", "#284e81", "#ab634e", "#576db0"];

// Project a tilted torus on the server so its depth and open center survive without JS.
const particles = Array.from({ length: 56 * 12 }, (_, index) => {
  const row = Math.floor(index / 56);
  const aroundTube = (row * Math.PI * 2) / 12;
  const aroundRing = ((index % 56) + row * 0.38) * ((Math.PI * 2) / 56);
  const radius = ringRadius + tubeRadius * Math.cos(aroundTube);
  const point = new Vector3(
    radius * Math.cos(aroundRing),
    radius * Math.sin(aroundRing),
    tubeRadius * Math.sin(aroundTube),
  ).applyAxisAngle(tilt, 0.62);
  return { point, color: palette[(index * 7 + row) % palette.length] };
}).sort((a, b) => a.point.z - b.point.z);

export function DomainGlobe() {
  return (
    <GlobeInteraction>
      <svg viewBox="-112 -112 224 224">
        <g className="particle-ring">
          {particles.map(({ point, color }, index) => {
            const depth = (point.z + 72) / 144;
            return (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r={1.35 + 1.6 * depth}
                fill={color}
                opacity={0.4 + 0.59 * depth}
              />
            );
          })}
        </g>
      </svg>
    </GlobeInteraction>
  );
}
