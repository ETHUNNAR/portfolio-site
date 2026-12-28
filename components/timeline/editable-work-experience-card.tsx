"use client";

import { useState } from "react";
import { Trash2, Loader2, Pencil } from "lucide-react";
import { useAdmin } from "@/lib/admin-context";
import { createClient } from "@/lib/supabase/client";
import { EditWorkExperienceModal } from "@/components/admin/edit-work-experience-modal";
import { Entry, PointList, entryMetaClass, entryTitleClass } from "./entry";

interface EditableWorkExperienceCardProps {
  id: string;
  label: string;
  title: string;
  position: string;
  points: string[];
  onDelete?: () => void;
}

export function EditableWorkExperienceCard({
  id,
  label,
  title,
  position,
  points,
  onDelete,
}: EditableWorkExperienceCardProps) {
  const { isEditMode } = useAdmin();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setIsDeleting(true);
    const supabase = createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any).from("work_experiences").delete().eq("id", id);
    setIsDeleting(false);

    if (!error && onDelete) {
      onDelete();
    }
  };

  return (
    <>
      <Entry
        labels={[label]}
        actions={
          isEditMode &&
          onDelete && (
            <>
              <button
                onClick={() => setIsEditOpen(true)}
                className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-surface-lighter hover:text-ink"
                title="Edit"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-red-500/10 hover:text-red-400"
                title="Delete"
              >
                {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              </button>
            </>
          )
        }
        title={<h4 className={entryTitleClass}>{title}</h4>}
        meta={<p className={entryMetaClass}>{position}</p>}
      >
        <PointList points={points} />
      </Entry>

      {isEditOpen && (
        <EditWorkExperienceModal
          id={id}
          onClose={() => setIsEditOpen(false)}
          onSave={() => {
            setIsEditOpen(false);
            onDelete?.(); // Reuse onDelete as refetch
          }}
        />
      )}
    </>
  );
}
