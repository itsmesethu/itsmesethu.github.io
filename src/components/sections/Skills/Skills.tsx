"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { portfolioData } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Magnetic } from "@/components/ui/Magnetic";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/motion/variants";
import styles from "./Skills.module.scss";

const TOOL_NAMES = new Set(["GitHub", "Figma", "VS Code", "Postman"]);

export function Skills() {
  const { skills } = portfolioData;
  const coreSkills = skills.list.filter((skill) => !TOOL_NAMES.has(skill.name));
  const tools = skills.list.filter((skill) => TOOL_NAMES.has(skill.name));

  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <SectionHeading index="04" eyebrow="Capabilities" lines={["My", "Skills"]} />

        <motion.p
          className={styles.description}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {skills.description}
        </motion.p>

        <SkillField items={coreSkills} />

        <motion.p
          className={styles.toolsCaption}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {skills.toolsDescription}
        </motion.p>

        <SkillField items={tools} compact />
      </div>
    </section>
  );
}

function SkillField({
  items,
  compact,
}: {
  items: { logo: string; name: string }[];
  compact?: boolean;
}) {
  return (
    <motion.div
      className={styles.field}
      data-compact={compact}
      variants={staggerContainer(0.045)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {items.map((skill) => (
        <motion.div key={skill.name} variants={staggerItem}>
          <Magnetic className={styles.itemWrap} strength={0.25}>
            <div className={styles.item}>
              <span className={styles.itemGlow} aria-hidden="true" />
              <span className={styles.logoWrap}>
                <Image
                  src={skill.logo}
                  alt=""
                  width={28}
                  height={28}
                  className={styles.logo}
                  unoptimized
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </span>
              <span className={styles.name}>{skill.name}</span>
            </div>
          </Magnetic>
        </motion.div>
      ))}
    </motion.div>
  );
}
