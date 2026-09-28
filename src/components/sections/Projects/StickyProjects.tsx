"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ProjectWithSlug } from "@/lib/data";
import { lenisStore, scrollToTarget } from "@/lib/lenisStore";
import { useCursor } from "@/components/layout/CursorContext";
import { EASE_EXPO } from "@/lib/motion/variants";
import { ProjectVisual } from "./ProjectVisual";
import styles from "./StickyProjects.module.scss";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function StickyProjects({ projects }: { projects: ProjectWithSlug[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const onScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const containerH = container.offsetHeight;
      const viewportH = window.innerHeight;

      const scrolled = -rect.top;
      const scrollable = containerH - viewportH;
      if (scrollable <= 0) return;

      const p = Math.max(0, Math.min(1, scrolled / scrollable));
      setProgress(p);
      const idx = Math.min(projects.length - 1, Math.floor(p * projects.length));
      setActive((prev) => (prev === idx ? prev : idx));
    };

    const lenis = lenisStore.instance;
    if (lenis) {
      lenis.on("scroll", onScroll);
      onScroll();
      return () => { lenis.off("scroll", onScroll); };
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [projects.length]);

  const goTo = (index: number) => {
    const container = containerRef.current;
    if (!container) return;
    const containerH = container.offsetHeight;
    const viewportH = window.innerHeight;
    const scrollable = containerH - viewportH;
    const targetScrolled = (index / projects.length) * scrollable;
    const rect = container.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    scrollToTarget(absoluteTop + targetScrolled);
  };

  const current = projects[active];
  const summary = current.description.split("\n")[0];

  return (
    <div
      ref={containerRef}
      className={styles.pinWrap}
      style={{ height: `${projects.length * 100}vh` }}
    >
      <div className={styles.stage}>
        {/* ── Section label strip ───────────────────────────────────────── */}
        <div className={styles.strip}>
          <div className={`container ${styles.stripInner}`}>
            <div className={styles.stripMeta}>
              <span className={styles.eyebrow}>03 — Selected work</span>
            </div>
            <h2 className={styles.sectionTitle}>My Projects</h2>
          </div>
        </div>

        {/* ── Progress bar ─────────────────────────────────────────────── */}
        <div className={styles.progressBar}>
          <motion.div
            className={styles.progressFill}
            style={{ scaleX: progress }}
          />
        </div>

        {/* ── Main content grid ─────────────────────────────────────────── */}
        <div className={`container ${styles.stageInner}`}>

          {/* Left: text info */}
          <div className={styles.left}>
            <div className={styles.counterRow}>
              <span className={styles.counter}>{pad(active + 1)}</span>
              <span className={styles.counterSep}>/</span>
              <span className={styles.counterTotal}>{pad(projects.length)}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                className={styles.info}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: EASE_EXPO }}
              >
                <p className={styles.company}>{current.company}</p>
                <h3 className={styles.name}>{current.name}</h3>
                <p className={styles.description}>{summary}</p>

                <div className={styles.actions}>
                  <Link
                    href={`/work/${current.slug}`}
                    className={styles.link}
                    onMouseEnter={() => setCursor("view", "VIEW")}
                    onMouseLeave={resetCursor}
                  >
                    Explore project
                    <span className={styles.arrow} aria-hidden="true">→</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dot nav */}
            <div className={styles.dots} role="tablist" aria-label="Projects">
              {projects.map((project, i) => (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={project.name}
                  data-active={i === active}
                  className={styles.dot}
                  onClick={() => goTo(i)}
                  onMouseEnter={() => setCursor("hover")}
                  onMouseLeave={resetCursor}
                />
              ))}
            </div>
          </div>

          {/* Right: illustration */}
          <div className={styles.right}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                className={styles.visualWrap}
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -8 }}
                transition={{ duration: 0.5, ease: EASE_EXPO }}
              >
                <ProjectVisual variant={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
