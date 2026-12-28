import { SkillCategory } from "../types/portfolio.types";
import { Translations } from "../translations";

export const getSkillCategories = (t: Translations): SkillCategory[] => [
  {
    title: t.skillCategories.languages,
    skills: ["TypeScript", "JavaScript", "Python", "Java", "Dart", "SQL/NoSQL"],
  },
  {
    title: t.skillCategories.frontend,
    skills: ["React", "Angular", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: t.skillCategories.backendData,
    skills: ["Node.js", "RESTful APIs", "Firebase", "PostgreSQL", "Prisma", "Redis"],
  },
  {
    title: t.skillCategories.mobile,
    skills: ["Flutter", "React Native"],
  },
  {
    title: t.skillCategories.devopsTools,
    skills: ["Docker", "Git", "CI/CD" ,"GitHub Actions"],
  },
  {
    title: t.skillCategories.cloudServices,
    skills: ["Firebase", "Puter.js", "Vercel", "Sanity", "Sentry"],
  },
  {
    title: t.skillCategories.testing,
    skills: ["Jest", "Cypress"],
  }
];
