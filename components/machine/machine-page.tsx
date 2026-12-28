"use client";

import { ReactNode } from "react";
import { JourneySection } from "@/components/sections/journey-section";
import { getLanguages } from "@/lib/data/languages.data";
import { getSkillCategories } from "@/lib/data/skills.data";
import { useLanguage } from "@/lib/language-context";
import styles from "./machine.module.css";
import { Story } from "./story";

function Points({ items }: { items: string[] }) {
  return (
    <ul className={styles.points}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Entry({ year, title, detail, children }: { year: string; title: string; detail: string; children: ReactNode }) {
  return (
    <article className={styles.entry}>
      <p className={styles.year}>{year}</p>
      <div>
        <h3>{title}</h3>
        <p className={styles.detail}>{detail}</p>
        {children}
      </div>
    </article>
  );
}

export function MachinePage() {
  const { t, language, setLanguage } = useLanguage();
  const { migrationTool: tool } = t;
  const other = language === "en" ? "da" : "en";

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <nav aria-label={t.menu.label}>
          <a href="#experience">{t.menu.work}</a>
          <a href="#skills">{t.menu.skills}</a>
          <a href="#contact">{t.menu.contact}</a>
        </nav>
        <div className={styles.switches}>
          {/* A full page load on purpose: the two designs have their own layouts */}
          <a href="/original">{t.designs.original}</a>
          <button type="button" lang={other} onClick={() => setLanguage(other)}>
            {other === "da" ? "Dansk" : "English"}
          </button>
        </div>
      </header>

      <main id="main-content">
        <Story />

        <div className={styles.route}>
          <JourneySection
            title={t.journey.title}
            subtitle={t.journey.subtitle}
            stops={[
              { name: t.journey.start, detail: t.journey.startPlace },
              { name: t.universalRobots.title, detail: "2024–2025" },
              { name: "Sneakerzone", detail: "2025" },
              { name: "Forsia", detail: t.journey.now },
            ]}
          />
        </div>

        <section id="experience" className={styles.section}>
          <h2>{t.experienceProjects}</h2>
          <Entry year="2026" title={t.forsia.title} detail={t.forsia.position}>
            <Points items={t.forsia.points} />
            <p className={styles.tools}>React, Next.js, TypeScript, Node.js, PostgreSQL, Prisma, Redis, Sanity, Sentry</p>
          </Entry>
          <Entry year="2025" title={t.sneakerzone.title} detail={t.sneakerzone.position}>
            <Points items={t.sneakerzone.points} />
          </Entry>
          <Entry year="2025" title={t.educationData.title} detail={t.educationData.institution}>
            <p className={styles.tools}>{t.educationData.competencies.join(", ")}</p>
          </Entry>
          <Entry year="2024–2025" title={t.universalRobots.title} detail={t.universalRobots.position}>
            <Points items={t.universalRobots.points} />
          </Entry>
        </section>

        <section className={styles.tool}>
          <div>
            <h2>{tool.title}</h2>
            <p className={styles.toolDetail}>
              {t.bachelorsThesis}, {t.productionDeployed}
            </p>
            <p>{tool.description}</p>
            <Points items={tool.points} />
          </div>
          <dl>
            {[
              [tool.metrics.onboarding, tool.metrics.onboardingValue],
              [tool.metrics.accuracy, "98%"],
              [tool.metrics.configs, "40+"],
              [tool.metrics.tickets, "−45%"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value.replace(/ (?=\S+$)/, "\u00a0")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.section}>
          <h2>{t.projectsTitle}</h2>
          <div className={styles.projects}>
            <article>
              <h3>{t.resumeAI.title}</h3>
              <p className={styles.detail}>
                {t.personalProject}, {t.serverless}
              </p>
              <p>{t.resumeAI.description}</p>
              <Points items={t.resumeAI.points} />
              <p className={styles.tools}>React, TypeScript, Tailwind CSS, Zustand, GPT, Claude, Grok</p>
            </article>
            <article>
              <h3>{t.trackit.title}</h3>
              <p className={styles.detail}>
                {t.mobileApp}, {t.crossPlatform}
              </p>
              <p>{t.trackit.description}</p>
              <p className={styles.accuracy}>
                <strong>95%</strong> {t.trackit.accuracy}
              </p>
              <p className={styles.tools}>Flutter, Dart, Firebase, OCR, Real-time Sync</p>
            </article>
          </div>
        </section>

        <section id="skills" className={`${styles.section} ${styles.split}`}>
          <h2>{t.technicalSkills}</h2>
          <dl className={styles.skills}>
            {getSkillCategories(t).map(({ title, skills }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={`${styles.section} ${styles.split}`}>
          <h2>{t.languagesTitle}</h2>
          <dl className={styles.skills}>
            {getLanguages(t).map(({ lang, level }) => (
              <div key={lang}>
                <dt>{level}</dt>
                <dd>{lang}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className={styles.contact}>
          <h2>{t.letsConnect}</h2>
          <p>{t.contactSubtitle}</p>
          <a href="mailto:vithe.ngo@gmail.com" className={styles.email}>
            vithe.ngo@gmail.com
          </a>
          <p className={styles.links}>
            <a href="tel:+4551901737">+45 51 90 17 37</a>
            <a href="https://www.linkedin.com/in/vi-the-ngo/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/ETHUNNAR" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
          <footer>
            <span>
              © {new Date().getFullYear()} Vi The Ngo. {t.footerText}
            </span>
            <a href="/original">{t.designs.original}</a>
          </footer>
        </section>
      </main>
    </div>
  );
}
