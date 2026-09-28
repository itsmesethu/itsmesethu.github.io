"use client";

import Link from "next/link";
import { motion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ProjectWithSlug } from "@/lib/data";
import { useCursor } from "@/components/layout/CursorContext";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/motion/variants";
import styles from "./ProjectList.module.scss";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function ProjectList({ projects }: { projects: ProjectWithSlug[] }) {
  const { setCursor, resetCursor } = useCursor();
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Drive the fill line exactly like Experience
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.75", "end 0.55"],
  });

  // IntersectionObserver — same rootMargin as Experience
  useEffect(() => {
    const elements = itemRefs.current.filter((el): el is HTMLLIElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.getAttribute("data-index")));
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [projects.length]);

  return (
    <div className={styles.track} ref={trackRef}>

      {/* Vertical progress line — identical to Experience */}
      <div className={styles.trackLine} aria-hidden="true">
        <div className={styles.trackLineBg} />
        <motion.div className={styles.trackLineFill} style={{ scaleY: scrollYProgress }} />
      </div>

      <ol className={styles.list}>
        {projects.map((project, i) => (
          <li
            key={project.slug}
            ref={(el) => { itemRefs.current[i] = el; }}
            data-index={i}
            data-active={activeIndex === i}
            className={styles.item}
          >
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {/* Dot marker on the track line */}
              <span className={styles.marker} aria-hidden="true" />

              {/* Header row */}
              <div className={styles.itemHeader}>
                <span className={styles.index}>{pad(i + 1)}</span>
                <span className={styles.company}>{project.company}</span>
              </div>

              {/* Project name */}
              <h3 className={styles.name}>{project.name}</h3>

              {/* Description — first paragraph only */}
              <p className={styles.description}>
                {project.description.split("\n")[0]}
              </p>

              {/* Skills chips */}
              {project.skills && project.skills.length > 0 && (
                <motion.div
                  className={styles.chips}
                  variants={staggerContainer(0.05)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  {project.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      className={styles.chip}
                      variants={staggerItem}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              )}

              {/* Case study link */}
              <Link
                href={`/work/${project.slug}`}
                className={styles.link}
                onMouseEnter={() => setCursor("view", "VIEW")}
                onMouseLeave={resetCursor}
              >
                Explore project <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
