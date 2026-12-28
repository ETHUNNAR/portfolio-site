import { Entry, Metrics, PointList, entryTitleClass } from "./entry";

interface ThesisCardProps {
  thesisLabel: string;
  deployedLabel: string;
  title: string;
  description: string;
  metrics: { value: string; label: string }[];
  points: string[];
}

export function ThesisCard({
  thesisLabel,
  deployedLabel,
  title,
  description,
  metrics,
  points,
}: ThesisCardProps) {
  return (
    <Entry
      featured
      labels={[thesisLabel, deployedLabel]}
      title={<h4 className={entryTitleClass}>{title}</h4>}
    >
      <p className="mt-2 max-w-[65ch] text-[15px] leading-6 text-ink-secondary">{description}</p>
      <Metrics metrics={metrics} />
      <PointList points={points} />
    </Entry>
  );
}
