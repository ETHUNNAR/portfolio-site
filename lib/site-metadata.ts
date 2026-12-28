import type { Metadata } from "next";

export const siteMetadata: Metadata = {
  title: "Vi The Ngo | Full Stack Developer",
  description:
    "Full-stack developer specializing in React, Next.js and TypeScript. Based in Odense, Denmark.",
  keywords: [
    "full stack developer",
    "software developer",
    "frontend",
    "React",
    "Next.js",
    "TypeScript",
    "Angular",
    "full-stack",
    "Denmark",
  ],
  authors: [{ name: "Vi The Ngo" }],
  metadataBase: new URL("https://vithengo.com"),
  openGraph: {
    title: "Vi The Ngo | Full Stack Developer",
    description:
      "Full-stack developer specializing in React, Next.js and TypeScript.",
    type: "website",
    locale: "en_US",
    siteName: "Vi The Ngo Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vi The Ngo | Full Stack Developer",
    description:
      "Full-stack developer specializing in React, Next.js and TypeScript.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    languages: {
      en: "/",
      da: "/?lang=da",
    },
  },
};
