"use client";

import { motion } from "motion/react";
import { portfolioData } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollRevealBlock } from "@/components/ui/ScrollRevealParagraph";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { fadeUp, viewportOnce } from "@/lib/motion/variants";
import styles from "./About.module.scss";

export function About() {
  const { about } = portfolioData;
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const paragraphs = about.description.split("\n\n").filter(Boolean);

  return (
    <section id="about" className={styles.about}>
      <div className={`container ${styles.grid}`}>
        <SectionHeading index="01" eyebrow="Introduction" lines={["About", "me"]} />

        <div className={styles.body}>
          <div className={styles.paragraphs}>
            {reducedMotion ? (
              paragraphs.map((para, i) => (
                <p key={i} className={styles.paragraph}>{para}</p>
              ))
            ) : (
              <ScrollRevealBlock paragraphs={paragraphs} paragraphClassName={styles.paragraph} />
            )}
          </div>

          <motion.div
            className={styles.focusList}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {["Design-minded", "Performance-focused", "Accessibility", "Product thinking"].map((tag) => (
              <span key={tag} className={styles.focusTag}>
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
