import { RoutePlate } from "@/components/route-plate";
import type { Translations } from "@/lib/translations";

interface HeroSectionProps {
  location: string;
  name: string;
  title: string;
  bio: string;
  viewMyWorkText: string;
  getInTouchText: string;
  project: Translations["heroProject"];
}

export function HeroSection({
  location,
  name,
  title,
  bio,
  viewMyWorkText,
  getInTouchText,
  project,
}: HeroSectionProps) {
  return (
    <section className="flex min-h-[100svh] items-center px-6 pb-16 pt-28 lg:py-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="hero-fade-in">
          <h1 className="font-display text-6xl font-medium leading-none tracking-[-0.02em] text-ink md:text-8xl">
            {name}
          </h1>
          <p className="mt-5 text-xl text-ink">
            {title}, {location}
          </p>
          <p className="mt-4 max-w-[52ch] leading-7 text-ink-secondary">{bio}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#experience"
              className="flex h-12 items-center rounded-lg bg-ink px-5 font-medium text-surface transition-colors hover:bg-white"
            >
              {viewMyWorkText}
            </a>
            <a
              href="#contact"
              className="flex h-12 items-center rounded-lg border border-line bg-surface-light px-5 font-medium text-ink transition-colors hover:bg-surface-lighter"
            >
              {getInTouchText}
            </a>
          </div>
        </div>

        <div className="hero-fade-in [animation-delay:60ms]">
          <RoutePlate {...project} />
        </div>
      </div>
    </section>
  );
}
