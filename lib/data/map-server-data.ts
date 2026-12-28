import { getIcon } from "@/lib/icon-map";
import type { Database } from "@/lib/supabase/database.types";
import type { SkillCategoryDB } from "./fetch-skills";
import type { WorkExperienceDB, EducationDB } from "./fetch-experiences";
import type { ProjectDB, ProjectMetricDB } from "./fetch-projects";

type Language = "en" | "da";
type SkillCategoryRow = Database["public"]["Tables"]["skill_categories"]["Row"];
type WorkExperienceRow = Database["public"]["Tables"]["work_experiences"]["Row"];
type EducationRow = Database["public"]["Tables"]["education"]["Row"];
type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
type LanguageRow = Database["public"]["Tables"]["languages"]["Row"];

export function mapSkills(
  raw: SkillCategoryRow[],
  language: Language
): SkillCategoryDB[] {
  return raw.map((row) => ({
    id: row.id,
    title: language === "en" ? row.title_en : row.title_da,
    icon: getIcon(row.icon_name),
    iconName: row.icon_name,
    skills: row.skills,
    sortOrder: row.sort_order,
  }));
}

export function mapWorkExperiences(
  raw: WorkExperienceRow[],
  language: Language
): WorkExperienceDB[] {
  return raw.map((row) => ({
    id: row.id,
    title: language === "en" ? row.title_en : row.title_da,
    position: language === "en" ? row.position_en : row.position_da,
    points: language === "en" ? row.points_en : row.points_da,
    yearLabel: row.year_label,
    sortOrder: row.sort_order,
  }));
}

export function mapEducation(
  raw: EducationRow[],
  language: Language
): EducationDB[] {
  return raw.map((row) => ({
    id: row.id,
    title: language === "en" ? row.title_en : row.title_da,
    institution: language === "en" ? row.institution_en : row.institution_da,
    competencies: language === "en" ? row.competencies_en : row.competencies_da,
    yearLabel: row.year_label,
    sortOrder: row.sort_order,
  }));
}

export function mapProjects(
  raw: ProjectRow[],
  language: Language
): ProjectDB[] {
  return raw.map((row) => {
    const metrics = row.metrics as ProjectMetricDB[] | null;
    return {
      id: row.id,
      title: language === "en" ? row.title_en : row.title_da,
      description: language === "en" ? row.description_en : row.description_da,
      technologies: row.technologies,
      points: language === "en" ? row.points_en : row.points_da,
      metrics: metrics?.map((m) => ({
        ...m,
        label: language === "en" ? m.label_en : m.label_da,
      })) as ProjectMetricDB[] | null,
      label: language === "en" ? row.label_en : row.label_da,
      yearLabel: row.year_label,
      sortOrder: row.sort_order,
      imageUrls: (row as ProjectRow & { image_urls?: string[] }).image_urls || [],
    };
  });
}

export function mapLanguages(
  raw: LanguageRow[],
  language: Language
): { lang: string; level: string; flag: string }[] {
  return raw.map((row) => ({
    lang: language === "en" ? row.lang_en : row.lang_da,
    level: language === "en" ? row.level_en : row.level_da,
    flag: row.flag,
  }));
}
