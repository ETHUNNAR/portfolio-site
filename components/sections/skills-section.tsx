"use client";

import { useState } from "react";
import { LucideIcon, Trash2, Loader2 } from "lucide-react";
import { Section } from "@/components/sections/section";
import { EditableText } from "@/components/admin/editable-text";
import { EditableList } from "@/components/admin/editable-list";
import { AddSkillCategory } from "@/components/admin/add-skill-category";
import { useAdmin } from "@/lib/admin-context";
import { createClient } from "@/lib/supabase/client";

export interface SkillCategoryWithId {
  id: string;
  title: string;
  icon: LucideIcon;
  iconName: string;
  skills: string[];
}

interface SkillsSectionProps {
  title: string;
  subtitle: string;
  categories: SkillCategoryWithId[];
  onRefresh?: () => void;
}

function SkillCategoryRow({
  category,
  onDelete,
}: {
  category: SkillCategoryWithId;
  onDelete?: () => void;
}) {
  const { isEditMode } = useAdmin();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Delete "${category.title}" category? This cannot be undone.`)) return;

    setIsDeleting(true);
    const supabase = createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any).from("skill_categories").delete().eq("id", category.id);
    setIsDeleting(false);

    if (!error && onDelete) {
      onDelete();
    }
  };

  return (
    <div className="group relative grid gap-2 border-b border-line py-5 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <EditableText
        value={category.title}
        table="skill_categories"
        id={category.id}
        field="title"
        as="h3"
        className="font-medium text-ink"
      />
      <EditableList
        items={category.skills}
        table="skill_categories"
        id={category.id}
        field="skills"
        className="flex flex-wrap gap-x-6 gap-y-1 text-ink-secondary"
        isTranslated={false}
        renderItem={(skill) => <span>{skill}</span>}
        placeholder="Add a skill..."
      />
      {isEditMode && onDelete && (
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="absolute right-0 top-3 rounded-lg p-2 text-ink-muted opacity-0 transition-[color,background-color,opacity] hover:bg-red-500/10 hover:text-red-400 focus-visible:opacity-100 group-hover:opacity-100"
          title="Delete category"
        >
          {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
}

export function SkillsSection({ title, subtitle, categories, onRefresh }: SkillsSectionProps) {
  const { isEditMode } = useAdmin();

  return (
    <Section title={title} subtitle={subtitle}>
      <div className="border-t border-line">
        {categories.map((category) => (
          <SkillCategoryRow key={category.id} category={category} onDelete={onRefresh} />
        ))}
      </div>
      {isEditMode && onRefresh && (
        <div className="mt-6">
          <AddSkillCategory onAdd={onRefresh} />
        </div>
      )}
    </Section>
  );
}
