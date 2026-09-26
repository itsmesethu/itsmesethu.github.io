"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { ProjectWithSlug } from "@/lib/data";
import { fadeUp, imageReveal, viewportOnce } from "@/lib/motion/variants";
import { useCursor } from "@/components/layout/CursorContext";
import { ProjectVisual } from "./ProjectVisual";
import styles from "./ProjectStack.module.scss";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function ProjectStack({ projects }: { projects: ProjectWithSlug[] }) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <div className={`container ${styles.stack}`}>
      {projects.map((project) => (
        <article key={project.slug} className={styles.card}>
          <motion.div
            className={styles.visual}
            variants={imageReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <ProjectVisual variant={project.index} />
          </motion.div>

          <motion.div
            className={styles.body}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <span className={styles.index}>{pad(project.index + 1)}</span>
            <p className={styles.company}>{project.company}</p>
            <h3 className={styles.name}>{project.name}</h3>
            <p className={styles.description}>{project.description.split("\n")[0]}</p>
            <Link
              href={`/work/${project.slug}`}
              className={styles.link}
              onMouseEnter={() => setCursor("view", "VIEW")}
              onMouseLeave={resetCursor}
            >
              Explore project <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </article>
      ))}
    </div>
  );
}
