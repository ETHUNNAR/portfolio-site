"use client";

import { useEffect, useRef } from "react";
import { TimelineItem } from "@/lib/types/portfolio.types";

// The line's tip stays this far down the screen while scrolling
const TIP_POSITION = 0.6;
const TAIL_LENGTH = 120;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Entries joined by a copper route that draws itself on scroll.
 * Without scripts, or with reduced motion, the route is shown finished.
 */
export function Timeline({ data }: { data: TimelineItem[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const tailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const tail = tailRef.current;
    if (!list || !tail) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const draw = () => {
      frame = 0;
      const items = Array.from(list.children) as HTMLLIElement[];
      const stops = items.map((item) => {
        const dot = item.querySelector<HTMLElement>("[data-dot]");
        return item.offsetTop + (dot ? dot.offsetTop + dot.offsetHeight / 2 : 0);
      });
      const first = stops[0];
      const last = stops[stops.length - 1];
      const tip = window.innerHeight * TIP_POSITION - list.getBoundingClientRect().top;
      const active = stops.filter((stop) => tip >= stop).length - 1;

      items.forEach((item, index) => {
        item.toggleAttribute("data-reached", index <= active);
        item.toggleAttribute("data-active", index === active);
        // Entries stay visible once they have been shown
        if (index <= active) item.setAttribute("data-seen", "");

        const line = item.querySelector<HTMLElement>("[data-line]");
        if (line) {
          const progress = clamp((tip - stops[index]) / (stops[index + 1] - stops[index]));
          line.style.transform = `scaleY(${progress})`;
        }
      });

      const position = Math.min(last, Math.max(first, tip));
      const length = clamp((position - first) / TAIL_LENGTH);
      tail.style.transform = `translateY(${position - TAIL_LENGTH}px) scaleY(${length})`;
      tail.style.opacity = tip > first && tip < last ? "1" : "0";
    };

    const requestDraw = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resizeObserver = new ResizeObserver(requestDraw);

    const stop = () => {
      window.removeEventListener("scroll", requestDraw);
      window.removeEventListener("resize", requestDraw);
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const start = () => {
      stop();
      list.parentElement?.toggleAttribute("data-live", !reducedMotion.matches);
      if (reducedMotion.matches) {
        list.querySelectorAll<HTMLElement>("[data-line]").forEach((line) => {
          line.style.transform = "";
        });
        return;
      }
      window.addEventListener("scroll", requestDraw, { passive: true });
      window.addEventListener("resize", requestDraw);
      resizeObserver.observe(list);
      draw();
    };

    start();
    reducedMotion.addEventListener("change", start);
    return () => {
      reducedMotion.removeEventListener("change", start);
      stop();
    };
  }, []);

  return (
    <div className="timeline relative [--stop:24px] md:[--stop:30px]">
      <ol ref={listRef}>
        {data.map((item, index) => {
          const isLast = index === data.length - 1;
          return (
            <li
              key={index}
              className={`relative pl-10 md:grid md:grid-cols-[260px_minmax(0,1fr)] md:gap-10 ${
                isLast ? "" : "pb-24 md:pb-32"
              }`}
            >
              {!isLast && (
                <span
                  className="absolute bottom-[calc(var(--stop)*-1)] left-[7px] top-[var(--stop)] w-0.5 bg-line"
                  aria-hidden="true"
                >
                  <span data-line className="block h-full origin-top bg-accent" />
                </span>
              )}
              <span
                data-dot
                className="timeline-dot absolute left-0 top-[calc(var(--stop)-8px)] z-10 h-4 w-4 rounded-full border-2 border-accent bg-accent"
                aria-hidden="true"
              />
              <h3 className="timeline-year mb-8 font-display text-5xl font-medium lining-nums leading-none tracking-[-0.02em] text-ink md:sticky md:top-16 md:mb-0 md:self-start md:text-6xl">
                {item.title}
              </h3>
              <div className="timeline-entry min-w-0 md:pt-4">{item.content}</div>
            </li>
          );
        })}
      </ol>
      <div
        ref={tailRef}
        className="timeline-tail pointer-events-none absolute left-[6px] top-0 w-1 origin-bottom rounded-full bg-gradient-to-b from-transparent to-accent-light opacity-0"
        style={{ height: TAIL_LENGTH }}
        aria-hidden="true"
      />
    </div>
  );
}
