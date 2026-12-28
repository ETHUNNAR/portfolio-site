import { Bricolage_Grotesque } from "next/font/google";
import { ReactNode } from "react";
import "../globals.css";
import { SiteDocument } from "@/components/site-document";
import { siteMetadata } from "@/lib/site-metadata";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata = siteMetadata;

export default function NewLayout({ children }: { children: ReactNode }) {
  return <SiteDocument fonts={bricolage.variable}>{children}</SiteDocument>;
}
