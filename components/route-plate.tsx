interface RoutePlateProps {
  title: string;
  context: string;
  before: string;
  beforeValue: string;
  after: string;
  afterValue: string;
  caption: string;
}

const STEP = 74;
const FIRST = 16;

// 14 stops, seven out along the top row and seven back along the bottom
const beforeHoles = Array.from({ length: 14 }, (_, i) =>
  i < 7
    ? { x: FIRST + i * STEP, y: 32 }
    : { x: FIRST + (13 - i) * STEP, y: 104 }
);
const afterHoles = [0, 1, 2].map((i) => ({ x: FIRST + i * STEP, y: 32 }));
const rowEnd = FIRST + 6 * STEP;
const beforePath = `M${FIRST} 32H${rowEnd}a36 36 0 0 1 0 72H${FIRST}`;
const afterPath = `M${FIRST} 32H${FIRST + 2 * STEP}`;

function Hole({ x, y, pinned = false }: { x: number; y: number; pinned?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="15" fill="url(#plate-rim)" />
      <circle r="12.5" fill="url(#plate-bore)" />
      {pinned && (
        <>
          <circle r="9.5" fill="url(#plate-pin)" />
          <circle r="4" fill="#7d4826" />
        </>
      )}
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

/** A machined plate: one drilled hole per day of onboarding, before and after the migration tool. */
export function RoutePlate({
  title,
  context,
  before,
  beforeValue,
  after,
  afterValue,
  caption,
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
      <svg viewBox="0 0 500 136" className="mt-3 block w-full" aria-hidden="true">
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
          <linearGradient id="plate-copper" gradientUnits="userSpaceOnUse" x1="0" y1="29" x2="0" y2="35">
            <stop offset="0" stopColor="#e3a174" />
            <stop offset="1" stopColor="#a5633a" />
          </linearGradient>
        </defs>
        <Groove d={beforePath} />
        {beforeHoles.map((hole) => (
          <Hole key={`${hole.x}-${hole.y}`} {...hole} />
        ))}
      </svg>

      <div className="mt-6 flex items-end justify-between gap-4 sm:mt-8">
        <span className="text-sm text-ink-secondary">{after}</span>
        <span className="text-4xl font-medium leading-none tracking-[-0.02em] text-ink sm:text-5xl">
          {afterValue}
        </span>
      </div>
      <svg viewBox="0 0 500 64" className="mt-3 block w-full" aria-hidden="true">
        <Groove d={afterPath} />
        <path d={afterPath} stroke="url(#plate-copper)" strokeWidth="6" fill="none" />
        {afterHoles.map((hole) => (
          <Hole key={hole.x} {...hole} pinned />
        ))}
      </svg>

      <p className="mt-3 text-sm text-ink-muted">{caption}</p>
    </figure>
  );
}
