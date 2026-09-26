"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/motion/variants";
import styles from "./More.module.scss";

const CATEGORIES = [
  {
    label: "Currently exploring",
    note: "New tools and patterns worth learning — details coming soon.",
  },
  {
    label: "Design & inspiration",
    note: "A running list of interfaces and ideas worth revisiting.",
  },
  {
    label: "Beyond the screen",
    note: "This space is reserved for what else is going on — check back soon.",
  },
];

export function More() {
  return (
    <section id="more" className={styles.more}>
      <div className="container">
        <SectionHeading index="05" eyebrow="Beyond the code" lines={["A little", "more"]} />

        <motion.div
          className={styles.grid}
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {CATEGORIES.map((category) => (
            <motion.div key={category.label} className={styles.card} variants={staggerItem}>
              <span className={styles.dash} aria-hidden="true" />
              <h3 className={styles.label}>{category.label}</h3>
              <p className={styles.note}>{category.note}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className={styles.footnote}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          This section grows as there is more to share.
        </motion.p>
      </div>
    </section>
  );
}
