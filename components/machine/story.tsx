"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/language-context";
import styles from "./machine.module.css";

/** The customer portal as a machine: dark at the agency, taken apart, and lit again in-house. */
export function Story() {
  const { t } = useLanguage();
  const story = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const opening = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLLIElement | null)[]>([]);
  const { heroProject: project, forsia } = t;

  useEffect(() => {
    let cancelled = false;
    let machine: { start: () => Promise<boolean>; stop: () => void } | undefined;
    const root = story.current!;
    const fallBack = () => {
      root.dataset.scene = "off";
    };

    import("./scene")
      .then(async ({ createMachine }) => {
        if (cancelled) return;
        machine = await createMachine({
          canvas: canvas.current!,
          story: root,
          stage: stage.current!,
          opening: opening.current!,
          labels: labels.current as HTMLElement[],
          onLost: fallBack,
        });
        if (cancelled) return machine.stop();
        if (await machine.start()) root.dataset.scene = "on";
      })
      // No WebGL: the page shows a still picture and all the text below each other
      .catch(() => {
        if (!cancelled) fallBack();
      });

    return () => {
      cancelled = true;
      machine?.stop();
    };
  }, []);

  return (
    <section ref={story} className={styles.story} data-scene="loading">
      <div ref={stage} className={styles.stage} data-moment="0" data-labels="false">
        <div className={styles.halo} />
        <picture className={styles.still}>
          <source media="(max-aspect-ratio: 95/100)" srcSet="/machine/tall.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/machine/wide.webp" alt="" />
        </picture>
        <canvas ref={canvas} className={styles.canvas} role="img" aria-label={`${project.title}: ${project.parts.join(", ")}`} />

        <div ref={opening} className={`${styles.moment} ${styles.opening}`}>
          <h1>{t.name}</h1>
          <p className={styles.role}>
            {t.title}, {t.location}
          </p>
          <p className={styles.copy}>{t.bio}</p>
          <div className={styles.actions}>
            <a href="#experience" className={styles.primary}>
              {t.viewMyWork}
            </a>
            <a href="#contact" className={styles.secondary}>
              {t.getInTouch}
            </a>
          </div>
        </div>

        <div className={styles.moment}>
          <h2>{project.title}</h2>
          <p className={styles.copy}>{project.context}</p>
          <p className={styles.owner}>
            {project.before} <strong>{project.beforeValue}</strong>
          </p>
        </div>

        <div className={styles.moment}>
          <p className={styles.summary}>{forsia.summary}</p>
        </div>

        <div className={styles.moment}>
          <p className={styles.inHouse}>{project.afterValue}</p>
          <p className={styles.resultLabel}>{t.selectedResult}</p>
          <p className={styles.summary}>{forsia.result}</p>
        </div>

        <ul className={styles.labels}>
          {project.parts.map((name, index) => (
            <li
              key={index}
              ref={(element) => {
                labels.current[index] = element;
              }}
              data-owned="false"
            >
              <strong>{name}</strong>
              <span className={styles.states}>
                <span>{project.beforeValue}</span>
                <span>{project.afterValue}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
