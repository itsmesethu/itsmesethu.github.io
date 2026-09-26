"use client";

import { motion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/motion/variants";
import styles from "./Experience.module.scss";

export function Experience() {
  const { experience } = portfolioData;
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.75", "end 0.55"],
  });

  useEffect(() => {
    const elements = itemRefs.current.filter((el): el is HTMLLIElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [experience.jobs.length]);

  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <SectionHeading index="02" eyebrow="Career" lines={["My", "Experience"]} />

        <div className={styles.track} ref={trackRef}>
          <div className={styles.trackLine} aria-hidden="true">
            <div className={styles.trackLineBg} />
            <motion.div className={styles.trackLineFill} style={{ scaleY: scrollYProgress }} />
          </div>

          <ol className={styles.list}>
            {experience.jobs.map((job, index) => (
              <li
                key={job.company}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                data-index={index}
                className={styles.item}
                data-active={activeIndex === index}
              >
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  <span className={styles.marker} aria-hidden="true" />

                  <div className={styles.itemHeader}>
                    <span className={styles.timeline}>{job.timeline}</span>
                    <span className={styles.location}>{job.location}</span>
                  </div>

                  <h3 className={styles.company}>{job.company}</h3>
                  <p className={styles.role}>{job.role}</p>

                  <motion.ul
                    className={styles.responsibilities}
                    variants={staggerContainer(0.07)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                  >
                    {job.responsibilities.map((item) => (
                      <motion.li key={item} variants={staggerItem}>
                        {item}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
