"use client";

import { useState } from "react";
import Image from "next/image";
import { Trash2, Loader2, Pencil } from "lucide-react";
import { useAdmin } from "@/lib/admin-context";
import { createClient } from "@/lib/supabase/client";
import { EditProjectModal } from "@/components/admin/edit-project-modal";
import { Entry, Metrics, PlainList, PointList, entryTitleClass } from "./entry";

interface EditableProjectCardProps {
  id: string;
  label: string;
  secondaryLabel?: string;
  title: string;
  description: string;
  technologies: string[];
  points?: string[];
  metrics?: { value: string; label: string }[];
  imageUrls?: string[];
  onDelete?: () => void;
}

export function EditableProjectCard({
  id,
  label,
  secondaryLabel,
  title,
  description,
  technologies,
  points,
  metrics = [],
  imageUrls = [],
  onDelete,
}: EditableProjectCardProps) {
  const { isEditMode } = useAdmin();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setIsDeleting(true);
    const supabase = createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any).from("projects").delete().eq("id", id);
    setIsDeleting(false);

    if (!error && onDelete) {
      onDelete();
    }
  };

  return (
    <>
      <Entry
        featured={metrics.length > 2}
        labels={[label, secondaryLabel]}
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
      >
        <p className="mt-2 max-w-[65ch] text-[15px] leading-6 text-ink-secondary">{description}</p>
        {metrics.length > 0 && <Metrics metrics={metrics} />}
        {points && points.length > 0 && <PointList points={points} />}
        <PlainList items={technologies} />
        {imageUrls.length > 0 && (
          <div className={`grid gap-2 mt-6 ${
            imageUrls.length === 1 ? 'grid-cols-1' :
            imageUrls.length === 2 ? 'grid-cols-2' :
            'grid-cols-3'
          }`}>
            {imageUrls.map((url, idx) => (
              <button
                key={idx}
                onClick={() => setExpandedImage(url)}
                className="relative aspect-video rounded-lg overflow-hidden border border-line hover:border-ink-muted transition-colors"
              >
                <Image
                  src={url}
                  alt={`${title} - Screenshot ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        )}
      </Entry>

      {expandedImage && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setExpandedImage(null)}
        >
          <Image
            src={expandedImage}
            alt="Expanded view"
            width={1200}
            height={800}
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            sizes="90vw"
          />
        </div>
      )}

      {isEditOpen && (
        <EditProjectModal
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
