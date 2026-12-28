import { Timeline } from "@/components/ui/timeline";
import { TimelineItem } from "@/lib/types/portfolio.types";

interface ExperienceSectionProps {
  title: string;
  subtitle: string;
  timelineData: TimelineItem[];
}

export function ExperienceSection({ title, subtitle, timelineData }: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 section-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            {title}
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto">
            {subtitle}
          </p>
        </div>
      </div>

      <Timeline data={timelineData} />
    </section>
  );
}
