import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EntryProps {
  /** Quiet line above the title, such as "Work experience" */
  labels: (string | undefined)[];
  title: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  /** Raised plate, for the one entry that should lead */
  featured?: boolean;
}

export const entryTitleClass = "text-xl font-medium text-ink";
export const entryMetaClass = "mt-1 text-sm text-ink-secondary";

export function Entry({ labels, title, meta, children, actions, featured }: EntryProps) {
  return (
    <article
      className={cn(
        "group relative",
        featured && "rounded-2xl border border-line bg-surface-light p-5 sm:p-8"
      )}
    >
      {actions && (
        <div className="absolute right-0 top-0 z-10 flex gap-1 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
          {actions}
        </div>
      )}
      <p className="mb-2 text-sm text-ink-muted">{labels.filter(Boolean).join(", ")}</p>
      {title}
      {meta}
      {children}
    </article>
  );
}

function highlightNumbers(text: string): ReactNode[] {
  return text.split(/(\d+%|\d+\+)/g).map((part, index) =>
    /^\d+(%|\+)$/.test(part) ? (
      <span key={index} className="font-medium text-ink">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export function PointList({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 max-w-[65ch] space-y-2 text-[15px] leading-6 text-ink-secondary">
      {points.map((point, index) => (
        <li key={index} className="flex gap-3">
          <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-ink-muted" aria-hidden="true" />
          <span>{highlightNumbers(point)}</span>
        </li>
      ))}
    </ul>
  );
}

export const plainListClass = "mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-secondary";

export function PlainList({ items }: { items: string[] }) {
  return (
    <ul className={plainListClass}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export function Metrics({ metrics }: { metrics: { value: string; label: string }[] }) {
  if (metrics.length < 3) {
    return (
      <dl className="mt-4 space-y-1 text-[15px] leading-6">
        {metrics.map((metric, index) => (
          <div key={index} className="flex gap-2">
            <dd className="order-first font-medium tabular-nums text-ink">{metric.value}</dd>
            <dt className="text-ink-secondary">{metric.label}</dt>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line py-5 sm:grid-cols-3">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className={cn("flex flex-col", index === 0 && "col-span-2 sm:col-span-3")}
        >
          <dt className="order-last mt-1 text-sm text-ink-secondary">{metric.label}</dt>
          <dd
            className={cn(
              "font-medium tabular-nums",
              index === 0 ? "text-2xl text-accent sm:text-3xl" : "text-xl text-ink"
            )}
          >
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
