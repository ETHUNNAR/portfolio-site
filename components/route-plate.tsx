import { RouteReveal } from "@/components/route-reveal";

interface RoutePlateProps {
  title: string;
  context: string;
  before: string;
  beforeValue: string;
  after: string;
  afterValue: string;
  /** The parts of the product that were handed over, one per column */
  parts: string[];
}

// Stops sit in the middle of four equal columns, so the labels below line up
const columns = [62.5, 187.5, 312.5, 437.5];
const TOP = 20;
const BOTTOM = 124;
const FIRST = columns[0];
const LAST = columns[columns.length - 1];
const topPath = `M${FIRST} ${TOP}H${LAST}`;
const bottomPath = `M${FIRST} ${BOTTOM}H${LAST}`;

function Hole({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="15" fill="url(#plate-rim)" />
      <circle r="12.5" fill="url(#plate-bore)" />
    </g>
  );
}

function Groove({ d }: { d: string }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#ffffff" strokeOpacity="0.09" strokeWidth="9" transform="translate(0 1.25)" />
      <path d={d} stroke="#0c0c0d" strokeWidth="9" />
    </g>
  );
}

/** A machined plate: each part of the product moves from the agency's row to the in-house one. */
export function RoutePlate({
  title,
  context,
  before,
  beforeValue,
  after,
  afterValue,
  parts,
}: RoutePlateProps) {
  return (
    <figure className="rounded-2xl border border-line bg-surface-light p-5 sm:p-8">
      <figcaption className="border-b border-line pb-5 sm:pb-6">
        <p className="font-medium text-ink">{title}</p>
        <p className="mt-1 text-sm text-ink-secondary">{context}</p>
      </figcaption>

      <div className="mt-5 flex items-baseline justify-between gap-4 sm:mt-6">
        <span className="text-sm text-ink-secondary">{before}</span>
        <span className="text-xl text-ink-secondary">{beforeValue}</span>
      </div>

      <RouteReveal>
        <svg viewBox="0 0 500 144" className="mt-5 block w-full" aria-hidden="true">
          <defs>
            <linearGradient id="plate-rim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#101011" />
              <stop offset="1" stopColor="#4a4a4e" />
            </linearGradient>
            <radialGradient id="plate-bore" cx="0.5" cy="0.7" r="0.7">
              <stop offset="0" stopColor="#1b1b1d" />
              <stop offset="1" stopColor="#070708" />
            </radialGradient>
            <radialGradient id="plate-pin" cx="0.38" cy="0.28" r="0.85">
              <stop offset="0" stopColor="#efb98f" />
              <stop offset="0.45" stopColor="#c77d4e" />
              <stop offset="1" stopColor="#7d4826" />
            </radialGradient>
            <radialGradient id="plate-steel" cx="0.38" cy="0.28" r="0.85">
              <stop offset="0" stopColor="#b4b4b8" />
              <stop offset="0.45" stopColor="#77777c" />
              <stop offset="1" stopColor="#3f3f43" />
            </radialGradient>
            <linearGradient
              id="plate-copper"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1={BOTTOM - 3}
              x2="0"
              y2={BOTTOM + 3}
            >
              <stop offset="0" stopColor="#e3a174" />
              <stop offset="1" stopColor="#a5633a" />
            </linearGradient>
          </defs>

          <Groove d={topPath} />
          <Groove d={bottomPath} />
          {columns.map((x) => (
            <Groove key={x} d={`M${x} ${TOP}V${BOTTOM}`} />
          ))}
          <rect
            className="route-line"
            x={FIRST}
            y={BOTTOM - 3}
            width={LAST - FIRST}
            height="6"
            fill="url(#plate-copper)"
          />
          {columns.map((x) => (
            <g key={x}>
              <Hole x={x} y={TOP} />
              <Hole x={x} y={BOTTOM} />
            </g>
          ))}
          {columns.map((x, index) => {
            const animationDelay = `${500 + index * 120}ms`;
            return (
              <g key={x} transform={`translate(${x} ${BOTTOM})`}>
                <g className="route-pin" style={{ animationDelay }}>
                  <circle r="9.5" fill="url(#plate-pin)" />
                  <circle r="4" fill="#7d4826" />
                  <g className="route-pin-steel" style={{ animationDelay }}>
                    <circle r="9.5" fill="url(#plate-steel)" />
                    <circle r="4" fill="#3f3f43" />
                  </g>
                </g>
              </g>
            );
          })}
        </svg>
      </RouteReveal>

      <ul className="mt-2 grid grid-cols-4 text-center text-xs text-ink-secondary sm:text-sm">
        {parts.map((part) => (
          <li key={part}>{part}</li>
        ))}
      </ul>

      <div className="mt-6 flex items-end justify-between gap-4 sm:mt-8">
        <span className="text-sm text-ink-secondary">{after}</span>
        <span className="text-4xl font-medium leading-none tracking-[-0.02em] text-ink sm:text-5xl">
          {afterValue}
        </span>
      </div>
    </figure>
  );
}
