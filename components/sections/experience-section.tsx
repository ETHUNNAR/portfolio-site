import { Section } from "@/components/sections/section";
import { Timeline } from "@/components/ui/timeline";
import { TimelineItem } from "@/lib/types/portfolio.types";

interface ExperienceSectionProps {
  title: string;
  subtitle: string;
  timelineData: TimelineItem[];
}

export function ExperienceSection({ title, subtitle, timelineData }: ExperienceSectionProps) {
  return (
    <Section id="experience" title={title} subtitle={subtitle}>
      <Timeline data={timelineData} />
    </Section>
  );
}
