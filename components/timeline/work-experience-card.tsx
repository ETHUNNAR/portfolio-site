import { Entry, PlainList, PointList, entryMetaClass, entryTitleClass } from "./entry";

interface WorkExperienceCardProps {
  label: string;
  title: string;
  position: string;
  points: string[];
  summary?: string;
  resultLabel?: string;
  result?: string;
  technologies?: string[];
}

export function WorkExperienceCard({
  label,
  title,
  position,
  points,
  summary,
  resultLabel,
  result,
  technologies,
}: WorkExperienceCardProps) {
  return (
    <Entry
      labels={[label]}
      title={<h4 className={entryTitleClass}>{title}</h4>}
      meta={<p className={entryMetaClass}>{position}</p>}
    >
      {summary && (
        <p className="mt-4 max-w-[65ch] text-[15px] leading-6 text-ink-secondary">{summary}</p>
      )}
      <PointList points={points} />
      {result && (
        <div className="mt-6 max-w-[65ch] border-l-2 border-accent pl-4">
          <p className="text-sm text-ink-muted">{resultLabel}</p>
          <p className="mt-1 leading-6 text-ink">{result}</p>
        </div>
      )}
      {technologies && <PlainList items={technologies} />}
    </Entry>
  );
}
