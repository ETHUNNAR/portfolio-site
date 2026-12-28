"use client";

import dynamic from "next/dynamic";

const EditModeToolbar = dynamic(
  () =>
    import("@/components/admin/edit-mode-toolbar").then(
      (mod) => mod.EditModeToolbar
    ),
  { ssr: false }
);

export function LazyEditModeToolbar() {
  return <EditModeToolbar />;
}
