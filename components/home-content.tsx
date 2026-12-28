"use client";

import { Footer } from "@/components/layout/footer";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LanguagesSection } from "@/components/sections/languages-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { getLanguages } from "@/lib/data/languages.data";
import { getSkillCategories } from "@/lib/data/skills.data";
import { getTimelineData } from "@/lib/data/timeline.data";
import { useLanguage } from "@/lib/language-context";

export function HomeContent() {
  const { t } = useLanguage();

  return (
    <main id="main-content" className="min-h-screen bg-surface">
      <HeroSection
        location={t.location}
        name={t.name}
        title={t.title}
        bio={t.bio}
        viewMyWorkText={t.viewMyWork}
        getInTouchText={t.getInTouch}
        project={t.heroProject}
      />
      <ExperienceSection
        title={t.experienceProjects}
        subtitle={t.experienceSubtitle}
        timelineData={getTimelineData(t)}
      />
      <SkillsSection
        title={t.technicalSkills}
        subtitle={t.skillsSubtitle}
        categories={getSkillCategories(t)}
      />
      <LanguagesSection title={t.languagesTitle} languages={getLanguages(t)} />
      <ContactSection title={t.letsConnect} subtitle={t.contactSubtitle} />
      <Footer footerText={t.footerText} />
    </main>
  );
}
