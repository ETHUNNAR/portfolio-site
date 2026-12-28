import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { Database } from "@/lib/supabase/database.types";

export type SkillCategoryRow = Database["public"]["Tables"]["skill_categories"]["Row"];
export type WorkExperienceRow = Database["public"]["Tables"]["work_experiences"]["Row"];
export type EducationRow = Database["public"]["Tables"]["education"]["Row"];
export type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
export type LanguageRow = Database["public"]["Tables"]["languages"]["Row"];

export interface ServerData {
  skills: SkillCategoryRow[];
  workExperiences: WorkExperienceRow[];
  education: EducationRow[];
  projects: ProjectRow[];
  languages: LanguageRow[];
  isUsingSupabase: boolean;
}

export async function fetchAllServerData(): Promise<ServerData> {
  if (!isSupabaseConfigured()) {
    return {
      skills: [],
      workExperiences: [],
      education: [],
      projects: [],
      languages: [],
      isUsingSupabase: false,
    };
  }

  try {
    const supabase = await createClient();

    const [skillsRes, workRes, eduRes, projectsRes, languagesRes] =
      await Promise.all([
        supabase.from("skill_categories").select("*").order("sort_order"),
        supabase.from("work_experiences").select("*").order("sort_order"),
        supabase.from("education").select("*").order("sort_order"),
        supabase.from("projects").select("*").order("sort_order"),
        supabase.from("languages").select("*").order("sort_order"),
      ]);

    return {
      skills: (skillsRes.data || []) as SkillCategoryRow[],
      workExperiences: (workRes.data || []) as WorkExperienceRow[],
      education: (eduRes.data || []) as EducationRow[],
      projects: (projectsRes.data || []) as ProjectRow[],
      languages: (languagesRes.data || []) as LanguageRow[],
      isUsingSupabase: true,
    };
  } catch (err) {
    console.error("Server data fetch failed:", err);
    return {
      skills: [],
      workExperiences: [],
      education: [],
      projects: [],
      languages: [],
      isUsingSupabase: false,
    };
  }
}
