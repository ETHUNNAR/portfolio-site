import { Section } from "@/components/sections/section";
import { LanguageInfo } from "@/lib/types/portfolio.types";

interface LanguagesSectionProps {
  title: string;
  languages: LanguageInfo[];
}

export function LanguagesSection({ title, languages }: LanguagesSectionProps) {
  return (
    <Section title={title}>
      <dl className="border-t border-line">
        {languages.map((item) => (
          <div
            key={item.lang}
            className="grid grid-cols-2 gap-6 border-b border-line py-4 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10"
          >
            <dt className="font-medium text-ink">{item.lang}</dt>
            <dd className="text-ink-secondary">{item.level}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
