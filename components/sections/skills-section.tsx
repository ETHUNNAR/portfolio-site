import { Section } from "@/components/sections/section";
import { SkillCategory } from "@/lib/types/portfolio.types";

interface SkillsSectionProps {
  title: string;
  subtitle: string;
  categories: SkillCategory[];
}

export function SkillsSection({ title, subtitle, categories }: SkillsSectionProps) {
  return (
    <Section title={title} subtitle={subtitle}>
      <div className="border-t border-line">
        {categories.map((category) => (
          <div
            key={category.title}
            className="grid gap-2 border-b border-line py-5 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10"
          >
            <h3 className="font-medium text-ink">{category.title}</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-ink-secondary">
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
