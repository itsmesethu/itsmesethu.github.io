"use client";

import { motion } from "motion/react";
import { portfolioData } from "@/lib/data";
import { scrollToTarget } from "@/lib/lenisStore";
import { LogoMark } from "@/components/ui/LogoMark";
import { staggerContainer, fadeUp, viewportOnce, EASE_EXPO } from "@/lib/motion/variants";
import { useCursor } from "@/components/layout/CursorContext";
import styles from "./Footer.module.scss";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: (h: typeof portfolioData.hero) => h.socialLinks.linkedin, external: true },
  { label: "Instagram", href: (h: typeof portfolioData.hero) => h.socialLinks.instagram, external: true },
  { label: "Email", href: (h: typeof portfolioData.hero) => `mailto:${h.email}?subject=${encodeURIComponent(h.emailSubject)}&body=${encodeURIComponent(h.emailBody)}`, external: false },
];

export function Footer() {
  const { hero } = portfolioData;
  const { setCursor, resetCursor } = useCursor();
  const year = new Date().getFullYear();

  return (
    <motion.footer
      className={styles.footer}
      variants={staggerContainer(0.07)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {/* ── CTA strip ──────────────────────────────────────────────────── */}
      <div className={`container ${styles.cta}`}>
        <motion.p className={styles.ctaEyebrow} variants={fadeUp}>
          Available for opportunities
        </motion.p>

        <motion.a
          href={`mailto:${hero.email}?subject=${encodeURIComponent(hero.emailSubject)}&body=${encodeURIComponent(hero.emailBody)}`}
          className={styles.ctaLink}
          variants={fadeUp}
          onMouseEnter={() => setCursor("hover")}
          onMouseLeave={resetCursor}
        >
          <span className={styles.ctaText}>Let&apos;s work together</span>
          <motion.span
            className={styles.ctaArrow}
            aria-hidden="true"
            whileHover={{ x: 4, y: -4 }}
            transition={{ duration: 0.25, ease: EASE_EXPO }}
          >
            ↗
          </motion.span>
        </motion.a>

        <motion.div className={styles.ctaDivider} variants={{
          hidden: { scaleX: 0 },
          visible: { scaleX: 1, transition: { duration: 1.1, ease: EASE_EXPO } },
        }} />
      </div>

      {/* ── Bottom bar ─────────────────────────────────────────────────── */}
      <div className={`container ${styles.bar}`}>

        {/* Logo mark */}
        <motion.button
          type="button"
          className={styles.logoBtn}
          onClick={() => scrollToTarget(0)}
          aria-label="Back to top"
          variants={fadeUp}
          onMouseEnter={() => setCursor("hover")}
          onMouseLeave={resetCursor}
          whileHover={{ scale: 1.08, color: "var(--color-accent)" }}
          transition={{ duration: 0.25 }}
        >
          <LogoMark size={30} />
        </motion.button>

        {/* Social links — centre */}
        <motion.nav className={styles.social} aria-label="Social links" variants={fadeUp}>
          {SOCIAL_LINKS.map(({ label, href, external }) => (
            <a
              key={label}
              href={href(hero)}
              className={styles.socialLink}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onMouseEnter={() => setCursor(external ? "external" : "hover")}
              onMouseLeave={resetCursor}
            >
              {label}
            </a>
          ))}
        </motion.nav>

        {/* Copyright + back-to-top */}
        <motion.div className={styles.meta} variants={fadeUp}>
          <span className={styles.copy}>© {year} {hero.name}</span>
          <button
            type="button"
            className={styles.backToTop}
            onClick={() => scrollToTarget(0)}
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
          >
            Top ↑
          </button>
        </motion.div>
      </div>
    </motion.footer>
  );
}
