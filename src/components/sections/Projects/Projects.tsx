"use client";

import { getProjectsWithSlugs } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectList } from "./ProjectList";
import styles from "./Projects.module.scss";

export function Projects() {
  const projects = getProjectsWithSlugs();

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <SectionHeading index="03" eyebrow="Selected work" lines={["My", "Projects"]} />
        <ProjectList projects={projects} />
      </div>
    </section>
  );
}
