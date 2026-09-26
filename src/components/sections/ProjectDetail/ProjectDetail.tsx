"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { ProjectWithSlug } from "@/lib/data";
import { getProjectsWithSlugs } from "@/lib/data";
import { extractTechStack } from "@/lib/techStack";
import { ProjectVisual } from "@/components/sections/Projects/ProjectVisual";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/motion/variants";
import { useCursor } from "@/components/layout/CursorContext";
import styles from "./ProjectDetail.module.scss";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function ProjectDetail({ project }: { project: ProjectWithSlug }) {
  const { setCursor, resetCursor } = useCursor();
  const allProjects = getProjectsWithSlugs();
  const next = allProjects[(project.index + 1) % allProjects.length];
  const paragraphs = project.description.split("\n").filter(Boolean);
  const tech = extractTechStack(project.description);

  return (
    <article className={styles.detail}>
      <div className={`container ${styles.top}`}>
        <Link
          href="/#projects"
          className={styles.back}
          onMouseEnter={() => setCursor("hover")}
          onMouseLeave={resetCursor}
        >
          ← Back to work
        </Link>
        <span className={styles.number}>
          {pad(project.index + 1)} / {pad(allProjects.length)}
        </span>
      </div>

      <div className={`container ${styles.header}`}>
        <motion.p
          className={styles.company}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          {project.company}
        </motion.p>
        <motion.h1
          className={styles.name}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.05 }}
        >
          {project.name}
        </motion.h1>
      </div>

      <motion.div
        className={`container ${styles.visualWrap}`}
        initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
      >
        <ProjectVisual variant={project.index} className={styles.visual} />
      </motion.div>

      <div className={`container ${styles.body}`}>
        <div className={styles.description}>
          {paragraphs.map((paragraph, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <div className={styles.meta}>
          {tech.length > 0 && (
            <motion.div
              className={styles.metaBlock}
              variants={staggerContainer(0.05)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <span className={styles.metaLabel}>Built with</span>
              <div className={styles.tags}>
                {tech.map((item) => (
                  <motion.span key={item} className={styles.tag} variants={staggerItem}>
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className={`container ${styles.nextWrap}`}>
        <Link
          href={`/work/${next.slug}`}
          className={styles.next}
          onMouseEnter={() => setCursor("view", "VIEW")}
          onMouseLeave={resetCursor}
        >
          <span className={styles.nextLabel}>Next project</span>
          <span className={styles.nextName}>{next.name} →</span>
        </Link>
      </div>
    </article>
  );
}
