import { Entry, PlainList, entryMetaClass, entryTitleClass } from "./entry";

interface EducationCardProps {
  label: string;
  title: string;
  institution: string;
  competencies: string[];
}

export function EducationCard({ label, title, institution, competencies }: EducationCardProps) {
  return (
    <Entry
      labels={[label]}
      title={<h4 className={entryTitleClass}>{title}</h4>}
      meta={<p className={entryMetaClass}>{institution}</p>}
    >
      <PlainList items={competencies} />
    </Entry>
  );
}
