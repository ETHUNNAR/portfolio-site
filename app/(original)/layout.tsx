import type { Metadata } from "next";
import { Cormorant_Garamond, Sora } from "next/font/google";
import { ReactNode } from "react";
import "../globals.css";
import { LanguageToggle } from "@/components/language-toggle";
import { PlateBackground } from "@/components/plate-background";
import { SiteDocument } from "@/components/site-document";
import { siteMetadata } from "@/lib/site-metadata";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-display",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-body",
});

// Same content as the front page, so search engines should only list that one
export const metadata: Metadata = { ...siteMetadata, alternates: { canonical: "/" } };

export default function OriginalLayout({ children }: { children: ReactNode }) {
  return (
    <SiteDocument fonts={`dark ${cormorant.variable} ${sora.variable}`} background={<PlateBackground />}>
      <LanguageToggle />
      {children}
    </SiteDocument>
  );
}
