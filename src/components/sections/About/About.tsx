"use client";

import { motion } from "motion/react";
import { portfolioData } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, viewportOnce, EASE_EXPO } from "@/lib/motion/variants";
import styles from "./About.module.scss";

export function About() {
  const { about } = portfolioData;
  const paragraphs = about.description.split("\n\n").filter(Boolean);

  return (
    <section id="about" className={styles.about}>
      <div className={`container ${styles.grid}`}>
        <SectionHeading index="01" eyebrow="Introduction" lines={["About", "me"]} />

        <div className={styles.body}>
          <div className={styles.paragraphs}>
            {paragraphs.map((para, pIdx) => {
              const words = para.split(" ");
              return (
                <motion.p
                  key={pIdx}
                  className={styles.paragraph}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-5% 0% -5% 0%" }}
                  variants={{
                    visible: {
                      transition: {
                        staggerChildren: 0.04,
                        delayChildren: pIdx * 0.15,
                      },
                    },
                  }}
                >
                  {words.map((word, wIdx) => (
                    <motion.span
                      key={`${pIdx}-${wIdx}`}
                      className={styles.word}
                      variants={{
                        hidden: { opacity: 0, scale: 0.95 },
                        visible: {
                          opacity: 1,
                          scale: 1,
                          transition: { duration: 0.5, ease: EASE_EXPO },
                        },
                      }}
                    >
                      {word}{" "}
                    </motion.span>
                  ))}
                </motion.p>
              );
            })}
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
