"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import type { ProjectWithSlug } from "@/lib/data";
import { scrollToTarget } from "@/lib/lenisStore";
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
  const { setCursor, resetCursor } = useCursor();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(projects.length - 1, Math.floor(latest * projects.length));
    setActive((prev) => (prev === idx ? prev : idx));
  });

  const goTo = (index: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const targetY = window.scrollY + rect.top + (index / projects.length) * rect.height + 4;
    scrollToTarget(targetY);
  };

  const current = projects[active];
  const summary = current.description.split("\n")[0];

  return (
    <div ref={containerRef} className={styles.pinWrap} style={{ height: `${projects.length * 100}vh` }}>
      <div className={styles.stage}>
        <div className={`container ${styles.stageInner}`}>
          <div className={styles.left}>
            <span className={styles.counter}>
              {pad(active + 1)} <span className={styles.counterTotal}>/ {pad(projects.length)}</span>
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                className={styles.info}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: EASE_EXPO }}
              >
                <p className={styles.company}>{current.company}</p>
                <h3 className={styles.name}>{current.name}</h3>
                <p className={styles.description}>{summary}</p>
                <Link
                  href={`/work/${current.slug}`}
                  className={styles.link}
                  onMouseEnter={() => setCursor("view", "VIEW")}
                  onMouseLeave={resetCursor}
                >
                  Explore project <span aria-hidden="true">→</span>
                </Link>
              </motion.div>
            </AnimatePresence>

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
                />
              ))}
            </div>
          </div>

          <div className={styles.right}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                className={styles.visualWrap}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.55, ease: EASE_EXPO }}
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
