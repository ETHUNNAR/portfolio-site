import { Entry, Metrics, PlainList, PointList, entryTitleClass } from "./entry";

interface ProjectCardProps {
  label: string;
  secondaryLabel?: string;
  title: string;
  description: string;
  technologies: string[];
  points?: string[];
  metrics?: { value: string; label: string }[];
}

export function ProjectCard({
  label,
  secondaryLabel,
  title,
  description,
  technologies,
  points,
  metrics,
}: ProjectCardProps) {
  return (
    <Entry
      labels={[label, secondaryLabel]}
      title={<h4 className={entryTitleClass}>{title}</h4>}
    >
      <p className="mt-2 max-w-[65ch] text-[15px] leading-6 text-ink-secondary">{description}</p>
      {points && <PointList points={points} />}
      {metrics && <Metrics metrics={metrics} />}
      <PlainList items={technologies} />
    </Entry>
  );
}
