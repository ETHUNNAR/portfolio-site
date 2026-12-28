"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

/** Starts the plate's handover animation once, when most of it is on screen. */
export function RouteReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Wait until it is clear of the bottom edge of the screen
      { threshold: 0.8, rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-visible={visible}>
      {children}
    </div>
  );
}
