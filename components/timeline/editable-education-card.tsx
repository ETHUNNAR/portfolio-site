"use client";

import { useState } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { EditableText } from "@/components/admin/editable-text";
import { EditableList } from "@/components/admin/editable-list";
import { useAdmin } from "@/lib/admin-context";
import { createClient } from "@/lib/supabase/client";
import { Entry, entryMetaClass, entryTitleClass, plainListClass } from "./entry";

interface EditableEducationCardProps {
  id: string;
  label: string;
  title: string;
  institution: string;
  competencies: string[];
  onDelete?: () => void;
}

export function EditableEducationCard({
  id,
  label,
  title,
  institution,
  competencies,
  onDelete,
}: EditableEducationCardProps) {
  const { isEditMode } = useAdmin();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setIsDeleting(true);
    const supabase = createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any).from("education").delete().eq("id", id);
    setIsDeleting(false);

    if (!error && onDelete) {
      onDelete();
    }
  };

  return (
    <Entry
      labels={[label]}
      actions={
        isEditMode &&
        onDelete && (
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-red-500/10 hover:text-red-400"
            title="Delete"
          >
            {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          </button>
        )
      }
      title={
        <EditableText
          value={title}
          table="education"
          id={id}
          field="title"
          as="h4"
          className={entryTitleClass}
        />
      }
      meta={
        <EditableText
          value={institution}
          table="education"
          id={id}
          field="institution"
          as="p"
          className={entryMetaClass}
        />
      }
    >
      <EditableList
        items={competencies}
        table="education"
        id={id}
        field="competencies"
        isTranslated={true}
        className={plainListClass}
        placeholder="Add competency..."
        renderItem={(comp) => <span>{comp}</span>}
      />
    </Entry>
  );
}
