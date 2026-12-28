"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { getSkillCategories } from "@/lib/data/skills.data";
import { getLanguages } from "@/lib/data/languages.data";
import { getTimelineData } from "@/lib/data/timeline.data";
import { getEditableTimelineData } from "@/lib/data/editable-timeline.data";
import {
  mapSkills,
  mapWorkExperiences,
  mapEducation,
  mapProjects,
  mapLanguages,
} from "@/lib/data/map-server-data";
import { HeroSection } from "@/components/sections/hero-section";
import type { ServerData } from "@/lib/data/fetch-server";

const SkillsSection = dynamic(
  () =>
    import("@/components/sections/skills-section").then(
      (mod) => mod.SkillsSection
    ),
  { loading: () => <SectionSkeleton /> }
);

const ExperienceSection = dynamic(
  () =>
    import("@/components/sections/experience-section").then(
      (mod) => mod.ExperienceSection
    ),
  { loading: () => <SectionSkeleton /> }
);

const LanguagesSection = dynamic(
  () =>
    import("@/components/sections/languages-section").then(
      (mod) => mod.LanguagesSection
    ),
  { loading: () => <SectionSkeleton height="h-48" /> }
);

const ContactSection = dynamic(
  () =>
    import("@/components/sections/contact-section").then(
      (mod) => mod.ContactSection
    ),
  { loading: () => <SectionSkeleton height="h-48" /> }
);

const Footer = dynamic(
  () => import("@/components/layout/footer").then((mod) => mod.Footer),
  { loading: () => <div className="h-16" /> }
);

function SectionSkeleton({ height = "h-64" }: { height?: string }) {
  return (
    <div className={`py-20 px-6 ${height} animate-pulse`}>
      <div className="max-w-6xl mx-auto">
        <div className="h-10 w-64 bg-surface-lighter rounded-lg mx-auto mb-4" />
        <div className="h-5 w-96 bg-surface-light rounded-lg mx-auto mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-32 bg-surface-light rounded-2xl" />
          <div className="h-32 bg-surface-light rounded-2xl" />
          <div className="h-32 bg-surface-light rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

interface HomeContentProps {
  serverData: ServerData;
}

export function HomeContent({ serverData }: HomeContentProps) {
  const { language, t } = useLanguage();
  const [freshData, setFreshData] = useState<ServerData | null>(null);

  const data = freshData || serverData;

  const refetch = useCallback(async () => {
    try {
      const res = await fetch("/api/content/batch");
      if (!res.ok) {
        console.error("Refetch failed:", res.status);
        return;
      }
      const json = await res.json();
      setFreshData(json);
    } catch (err) {
      console.error("Refetch failed:", err);
    }
  }, []);

  const skillCategories = useMemo(() => {
    if (data.isUsingSupabase && data.skills.length > 0) {
      return mapSkills(data.skills, language);
    }
    return getSkillCategories(t).map((cat, index) => ({
      id: `static-${index}`,
      title: cat.title,
      icon: cat.icon,
      iconName: "Code2",
      skills: cat.skills,
    }));
  }, [data.isUsingSupabase, data.skills, language, t]);

  const languagesData = useMemo(() => {
    if (data.isUsingSupabase && data.languages.length > 0) {
      return mapLanguages(data.languages, language);
    }
    return getLanguages(t);
  }, [data.isUsingSupabase, data.languages, language, t]);

  const timelineData = useMemo(() => {
    if (!data.isUsingSupabase) {
      return getTimelineData(t);
    }

    const workExperiences = mapWorkExperiences(data.workExperiences, language);
    const education = mapEducation(data.education, language);
    const projects = mapProjects(data.projects, language);

    if (workExperiences.length === 0 && education.length === 0 && projects.length === 0) {
      return getTimelineData(t);
    }

    return getEditableTimelineData({
      t,
      workExperiences,
      education,
      projects,
      onAdd: refetch,
    });
  }, [data, language, t, refetch]);

  return (
    <main id="main-content" className="min-h-screen bg-surface">
      <HeroSection
        location={t.location}
        name={t.name}
        title={t.title}
        bio={t.bio}
        viewMyWorkText={t.viewMyWork}
        getInTouchText={t.getInTouch}
      />

      <SkillsSection
        title={t.technicalSkills}
        subtitle={t.skillsSubtitle}
        categories={skillCategories}
        onRefresh={refetch}
      />

      <ExperienceSection
        title={t.experienceProjects}
        subtitle={t.experienceSubtitle}
        timelineData={timelineData}
      />

      <LanguagesSection
        title={t.languagesTitle}
        languages={languagesData}
      />

      <ContactSection
        title={t.letsConnect}
        subtitle={t.contactSubtitle}
      />

      <Footer footerText={t.footerText} />
    </main>
  );
}
