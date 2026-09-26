"use client";

import { motion } from "motion/react";
import { portfolioData } from "@/lib/data";
import { scrollToTarget } from "@/lib/lenisStore";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion/variants";
import { useCursor } from "@/components/layout/CursorContext";
import styles from "./Footer.module.scss";

export function Footer() {
  const { hero } = portfolioData;
  const { setCursor, resetCursor } = useCursor();
  const year = new Date().getFullYear();

  return (
    <motion.footer
      className={styles.footer}
      variants={staggerContainer(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <div className={`container ${styles.top}`}>
        <motion.span variants={fadeUp} className={styles.mark}>
          {hero.name.toUpperCase()}
        </motion.span>

        <motion.p variants={fadeUp} className={styles.role}>
          {hero.title}
        </motion.p>

        <motion.nav variants={fadeUp} className={styles.social} aria-label="Social links">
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
          <a
            href={`mailto:${hero.email}?subject=${encodeURIComponent(hero.emailSubject)}&body=${encodeURIComponent(hero.emailBody)}`}
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
          >
            Email
          </a>
        </motion.nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copy}>
          © {year} {hero.name}
        </p>
        <button
          type="button"
          className={styles.backToTop}
          onClick={() => scrollToTarget(0)}
          onMouseEnter={() => setCursor("hover")}
          onMouseLeave={resetCursor}
        >
          Back to top ↑
        </button>
      </div>
    </motion.footer>
  );
}
