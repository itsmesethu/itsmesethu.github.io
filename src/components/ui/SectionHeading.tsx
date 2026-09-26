"use client";

import { motion } from "motion/react";
import { RevealText } from "@/components/ui/RevealText";
import { fadeUp, viewportOnce } from "@/lib/motion/variants";
import styles from "./SectionHeading.module.scss";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  lines: string[];
  align?: "left" | "right";
}

export function SectionHeading({ index, eyebrow, lines, align = "left" }: SectionHeadingProps) {
  return (
    <div className={styles.heading} data-align={align}>
      <motion.div
        className={styles.meta}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <span className={styles.index}>{index}</span>
        <span className={styles.eyebrow}>{eyebrow}</span>
      </motion.div>
      <h2 className={styles.title}>
        {lines.map((line, i) => (
          <RevealText
            key={line}
            text={line}
            as="span"
            className={styles.line}
            delay={i * 0.08}
          />
        ))}
      </h2>
    </div>
  );
}
