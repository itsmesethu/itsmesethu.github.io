"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { portfolioData } from "@/lib/data";
import { useIntro } from "@/components/layout/IntroContext";
import { useIsDesktop, useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useTheme } from "@/theme/ThemeProvider";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { EASE_EXPO } from "@/lib/motion/variants";
import { useCursor } from "@/components/layout/CursorContext";
import styles from "./Hero.module.scss";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function Hero() {
  const { hero } = portfolioData;
  const { phase } = useIntro();
  const { tokens } = useTheme();
  const isDesktop = useIsDesktop();
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { setCursor, resetCursor } = useCursor();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const sceneOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const visible = phase === "revealed";
  const firstSentence = hero ? portfolioData.about.description.split(". ")[0] + "." : "";

  return (
    <section id="top" ref={sectionRef} className={styles.hero}>
      {isDesktop && !reducedMotion && (
        <motion.div className={styles.scene} style={{ opacity: sceneOpacity, scale: sceneScale }}>
          <HeroScene accent={tokens.accent} />
        </motion.div>
      )}
      <div className={styles.glow} aria-hidden="true" />

      <motion.div className={`container ${styles.content}`} style={{ y: contentY }}>
        <motion.p
          className={styles.greeting}
          initial={{ opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.1 }}
        >
          {hero.greeting}
        </motion.p>

        <h1 className={styles.name}>
          <motion.span
            className={styles.nameClip}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={visible ? { clipPath: "inset(0 0 0% 0)" } : {}}
            transition={{ duration: 1, ease: EASE_EXPO, delay: 0.3 }}
          >
            {hero.name}
          </motion.span>
        </h1>

        <div className={styles.titleBlock}>
          <RevealText
            text={hero.title.split(" ")[0]}
            as="span"
            className={styles.titleLine}
            delay={0.75}
            stagger={0.04}
          />
          <RevealText
            text={hero.title.split(" ").slice(1).join(" ")}
            as="span"
            className={styles.titleLine}
            delay={0.85}
            stagger={0.04}
          />
        </div>

        <motion.p
          className={styles.statement}
          initial={{ opacity: 0, y: 16 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE_EXPO, delay: 1.15 }}
        >
          {firstSentence}
        </motion.p>

        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 16 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE_EXPO, delay: 1.3 }}
        >
          <Button
            href={hero.resumePath}
            download={hero.resumeDownloadName}
            variant="primary"
            arrow
            cursorLabel="↓"
          >
            View Résumé
          </Button>
          <div className={styles.socials}>
            <a
              href={hero.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursor("external", "↗")}
              onMouseLeave={resetCursor}
            >
              LinkedIn
            </a>
            <a
              href={hero.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursor("external", "↗")}
              onMouseLeave={resetCursor}
            >
              Instagram
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1.6 }}
      >
        <span className={styles.scrollLine} />
        <span className={styles.scrollLabel}>Scroll</span>
      </motion.div>
    </section>
  );
}
