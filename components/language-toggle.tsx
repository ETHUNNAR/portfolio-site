"use client";

import { useLanguage } from "@/lib/language-context";

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="absolute right-6 top-6 z-50 flex gap-2">
      {/* A full page load on purpose: the two designs have their own layouts */}
      <a
        href="/"
        className="flex items-center rounded-xl border border-line bg-surface-light px-4 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
      >
        {t.designs.latest}
      </a>
      <div
        className="flex items-center gap-1 rounded-xl border border-line bg-surface-light p-1"
        role="group"
        aria-label="Language selection"
      >
        <button
          onClick={() => setLanguage("en")}
          aria-label="Switch to English"
          aria-pressed={language === "en"}
          className={`h-9 rounded-lg px-3 text-sm font-medium transition-colors ${
            language === "en"
              ? "bg-surface-lighter text-ink"
              : "text-ink-secondary hover:text-ink"
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLanguage("da")}
          aria-label="Skift til dansk"
          aria-pressed={language === "da"}
          className={`h-9 rounded-lg px-3 text-sm font-medium transition-colors ${
            language === "da"
              ? "bg-surface-lighter text-ink"
              : "text-ink-secondary hover:text-ink"
          }`}
        >
          DA
        </button>
      </div>
    </div>
  );
}
