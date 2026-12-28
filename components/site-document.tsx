import { Analytics } from "@vercel/analytics/react";
import { ReactNode } from "react";
import { SmoothScroll } from "@/components/smooth-scroll";
import { LanguageProvider } from "@/lib/language-context";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vi The Ngo",
  jobTitle: "Full Stack Developer",
  url: "https://vithengo.com",
  email: "vithe.ngo@gmail.com",
  telephone: "+4551901737",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Odense",
    addressCountry: "DK",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Southern Denmark",
  },
  knowsAbout: [
    "React",
    "TypeScript",
    "Angular",
    "Next.js",
    "Full-Stack Development",
  ],
  sameAs: ["https://www.linkedin.com/in/vi-the-ngo/"],
};

interface SiteDocumentProps {
  /** The font variables of the design */
  fonts: string;
  /** Drawn behind the page */
  background?: ReactNode;
  children: ReactNode;
}

/** Everything the two designs share: the document, language, smooth scrolling and analytics. */
export function SiteDocument({ fonts, background, children }: SiteDocumentProps) {
  return (
    <html
      lang="en"
      className={fonts}
    >
      <head>
        <link rel="preconnect" href="https://vitals.vercel-insights.com" />
        <link rel="dns-prefetch" href="https://vitals.vercel-insights.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {background}
        <SmoothScroll>
          <LanguageProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:bg-ink focus:text-surface focus:rounded-lg"
            >
              Skip to main content
            </a>
            {children}
            <Analytics />
          </LanguageProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
