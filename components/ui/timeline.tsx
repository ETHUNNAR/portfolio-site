import { TimelineItem } from "@/lib/types/portfolio.types";

/** Entries joined by a copper route, with one stop per period. */
export function Timeline({ data }: { data: TimelineItem[] }) {
  return (
    <ol>
      {data.map((item, index) => {
        const isLast = index === data.length - 1;
        return (
          <li
            key={index}
            className={`relative pl-10 md:grid md:grid-cols-[160px_minmax(0,1fr)] md:gap-10 ${
              isLast ? "" : "pb-20"
            }`}
          >
            {!isLast && (
              <span
                className="absolute bottom-[-16px] left-[7px] top-4 w-0.5 bg-accent-dark"
                aria-hidden="true"
              />
            )}
            <span
              className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-accent bg-surface"
              aria-hidden="true"
            />
            <h3 className="mb-6 text-2xl leading-8 tabular-nums text-ink md:mb-0">{item.title}</h3>
            <div className="min-w-0 md:pt-1">{item.content}</div>
          </li>
        );
      })}
    </ol>
  );
}
