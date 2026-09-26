"use client";

import { getProjectsWithSlugs } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useIsDesktop } from "@/lib/hooks/useMediaQuery";
import { StickyProjects } from "./StickyProjects";
import { ProjectStack } from "./ProjectStack";
import styles from "./Projects.module.scss";

export function Projects() {
  const projects = getProjectsWithSlugs();
  const isDesktop = useIsDesktop();

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <SectionHeading index="03" eyebrow="Selected work" lines={["My", "Projects"]} />
      </div>

      <div className={styles.showcase}>
        {isDesktop ? <StickyProjects projects={projects} /> : <ProjectStack projects={projects} />}
      </div>
    </section>
  );
}
