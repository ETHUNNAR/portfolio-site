import { RouteReveal } from "@/components/route-reveal";

interface Stop {
  name: string;
  detail: string;
}

interface JourneySectionProps {
  title: string;
  subtitle: string;
  /** Four stops, from the start to where I am now */
  stops: Stop[];
}

interface Place {
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: "start" | "middle";
}

const WIDE = {
  width: 1600,
  height: 620,
  nameSize: 42,
  detailSize: 22,
  places: [
    { x: 150, y: 470, labelX: 124, labelY: 544, anchor: "start" },
    { x: 560, y: 385, labelX: 566, labelY: 458, anchor: "start" },
    { x: 960, y: 275, labelX: 966, labelY: 348, anchor: "start" },
    { x: 1400, y: 125, labelX: 1400, labelY: 208, anchor: "middle" },
  ] as Place[],
};

const TALL = {
  width: 760,
  height: 900,
  nameSize: 56,
  detailSize: 31,
  places: [
    { x: 110, y: 735, labelX: 80, labelY: 820, anchor: "start" },
    { x: 260, y: 540, labelX: 312, labelY: 566, anchor: "start" },
    { x: 410, y: 345, labelX: 462, labelY: 371, anchor: "start" },
    { x: 590, y: 120, labelX: 590, labelY: 212, anchor: "middle" },
  ] as Place[],
};

const RADIUS = 20;
const GAP = RADIUS + 8;

function leg(from: Place, to: Place) {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const dx = ((to.x - from.x) / length) * GAP;
  const dy = ((to.y - from.y) / length) * GAP;
  return `M${from.x + dx} ${from.y + dy}L${to.x - dx} ${to.y - dy}`;
}

function Course({ map, stops, className }: { map: typeof WIDE; stops: Stop[]; className: string }) {
  const last = map.places.length - 1;

  return (
    <svg viewBox={`0 0 ${map.width} ${map.height}`} className={`relative w-full ${className}`} aria-hidden="true">
      <g className="fill-none stroke-accent" strokeWidth="5">
        {map.places.slice(1).map((place, index) => (
          <path
            key={place.x}
            className="journey-leg"
            d={leg(map.places[index], place)}
            pathLength="1"
            style={{ animationDelay: `${300 + index * 600}ms` }}
          />
        ))}
      </g>
      {map.places.map((place, index) => (
        <g key={place.x} className="journey-stop" style={{ animationDelay: `${150 + index * 600}ms` }}>
          <circle cx={place.x} cy={place.y} r={RADIUS} className="fill-surface stroke-accent" strokeWidth="5" />
          {index === last && <circle cx={place.x} cy={place.y} r={RADIUS - 8} className="fill-accent" />}
          {/* The outline keeps labels readable on top of the contour lines */}
          <g
            className="fill-ink stroke-surface"
            strokeWidth="9"
            strokeLinejoin="round"
            paintOrder="stroke"
            textAnchor={place.anchor}
          >
            <text x={place.labelX} y={place.labelY} fontSize={map.nameSize} className="font-display font-medium">
              {stops[index].name}
            </text>
            <text
              x={place.labelX}
              y={place.labelY + map.detailSize * 1.45}
              fontSize={map.detailSize}
              className={index === last ? "fill-accent-light" : "fill-ink-secondary"}
            >
              {stops[index].detail}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

/** Where I started and where I am now, as a route over a contour map. */
export function JourneySection({ title, subtitle, stops }: JourneySectionProps) {
  return (
    <section className="pt-16 md:pt-24">
      <div className="px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl font-medium leading-tight text-ink md:text-5xl">{title}</h2>
          <p className="mt-3 text-ink-secondary">{subtitle}</p>
        </div>
      </div>
      <RouteReveal threshold={0.4}>
        <div
          className="relative mx-auto mt-6 max-w-2xl lg:max-w-none"
          role="img"
          aria-label={stops.map((stop) => `${stop.name}, ${stop.detail}`).join("; ")}
        >
          <div className="journey-terrain absolute inset-0">
            <div className="h-full w-full" />
          </div>
          <Course map={WIDE} stops={stops} className="hidden lg:block" />
          <Course map={TALL} stops={stops} className="lg:hidden" />
        </div>
      </RouteReveal>
    </section>
  );
}
