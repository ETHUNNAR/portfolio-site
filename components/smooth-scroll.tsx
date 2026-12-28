"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduceMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );

  // With reduced motion the browser scrolls natively and links jump
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: !reduceMotion,
        // Same 32px gap as scroll-mt-8 on the sections
        anchors: reduceMotion ? false : { offset: -32 },
      }}
    >
      {children}
    </ReactLenis>
  );
}
