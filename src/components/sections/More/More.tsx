"use client";

import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/motion/variants";
import { useCursor } from "@/components/layout/CursorContext";
import styles from "./More.module.scss";

// ── Category card data ────────────────────────────────────────────────────────

const CATEGORIES = [
  {
    index: "01",
    label: "Currently exploring",
    note: "New tools, frameworks, and patterns I'm actively digging into.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className={styles.cardIcon} aria-hidden="true">
        <circle cx="32" cy="32" r="4.5" stroke="currentColor" strokeWidth="1.4"/>
        <circle cx="32" cy="32" r="12" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.5"/>
        <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 5" opacity="0.3"/>
        <line x1="32" y1="10" x2="32" y2="4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <line x1="54" y1="32" x2="60" y2="32" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <line x1="47.8" y1="16.2" x2="52.0" y2="12.0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    index: "02",
    label: "Design & inspiration",
    note: "Interfaces, typography, and ideas that keep pulling me back.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className={styles.cardIcon} aria-hidden="true">
        <ellipse cx="32" cy="32" rx="22" ry="13" stroke="currentColor" strokeWidth="1.2" opacity="0.55"/>
        <circle cx="32" cy="32" r="7" stroke="currentColor" strokeWidth="1.4"/>
        <circle cx="32" cy="32" r="2.5" fill="currentColor" opacity="0.8"/>
        <line x1="10" y1="32" x2="4" y2="32" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4"/>
        <line x1="54" y1="32" x2="60" y2="32" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4"/>
        <line x1="16.5" y1="20.5" x2="12" y2="16" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3"/>
        <line x1="47.5" y1="20.5" x2="52" y2="16" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3"/>
      </svg>
    ),
  },
  {
    index: "03",
    label: "Beyond the screen",
    note: "Life outside the editor — music, film, the things that feed the work.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className={styles.cardIcon} aria-hidden="true">
        <path d="M 8 44 Q 20 28 32 36 Q 44 44 56 30" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.9"/>
        <path d="M 8 52 Q 22 38 32 44 Q 42 50 56 38" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" opacity="0.45"/>
        <circle cx="44" cy="18" r="6" stroke="currentColor" strokeWidth="1.3" opacity="0.75"/>
        <line x1="44" y1="8" x2="44" y2="5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.5"/>
        <line x1="51" y1="11" x2="53" y2="9" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.5"/>
        <line x1="54" y1="18" x2="57" y2="18" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
  },
];

// ── Horizontal elastic wire ───────────────────────────────────────────────────
// viewBox: 100×40. Wire runs left→right with a gentle catenary sag.
// Path: starts at (0,8), sags down to (50,28), ends at (100,8).
// This simulates a hanging wire between two fixed points.
const WIRE_H_PATH = "M 0 8 C 25 8, 30 32, 50 32 C 70 32, 75 8, 100 8";

function ElasticWire() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });

  return (
    <svg
      ref={ref}
      className={styles.wire}
      viewBox="0 0 100 40"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wh-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="var(--color-accent)" stopOpacity="0.6"/>
          <stop offset="50%"  stopColor="var(--color-accent)" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.6"/>
        </linearGradient>
        <filter id="wh-glow" x="-50%" y="-100%" width="200%" height="300%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="b"/>
          <feMerge>
            <feMergeNode in="b"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="wh-halo" x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="3.5"/>
        </filter>
        <filter id="wh-node" x="-400%" y="-400%" width="900%" height="900%">
          <feGaussianBlur stdDeviation="2" result="b"/>
          <feMerge>
            <feMergeNode in="b"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Halo bloom — very faint, wide */}
      <motion.path
        d={WIRE_H_PATH}
        stroke="var(--color-accent)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        opacity="0.1"
        filter="url(#wh-halo)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 0.1 } : { pathLength: 0, opacity: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      />

      {/* Core wire — thin, 0.9px */}
      <motion.path
        d={WIRE_H_PATH}
        stroke="url(#wh-grad)"
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        filter="url(#wh-glow)"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
      />

      {/* Travelling spark */}
      <motion.circle
        cx="0" cy="0" r="2"
        fill="var(--color-accent)"
        filter="url(#wh-node)"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        style={{
          offsetPath: `path('${WIRE_H_PATH}')`,
          offsetRotate: "0deg",
        } as React.CSSProperties}
      />

      {/* Left node (exit of card 03) */}
      <motion.circle cx="0" cy="8" r="2"
        fill="var(--color-accent)" filter="url(#wh-node)"
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
      />
      {/* Left node outer ring */}
      <motion.circle cx="0" cy="8" r="4.5"
        stroke="var(--color-accent)" strokeWidth="0.7" fill="none"
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 0.45 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.4, delay: 0.18 }}
      />

      {/* Right node (entry of photo card) */}
      <motion.circle cx="100" cy="8" r="2"
        fill="var(--color-accent)" filter="url(#wh-node)"
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.3, delay: 1.2 }}
      />
      {/* Right node outer ring */}
      <motion.circle cx="100" cy="8" r="4.5"
        stroke="var(--color-accent)" strokeWidth="0.7" fill="none"
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 0.45 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.4, delay: 1.25 }}
      />
    </svg>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

export function More() {
  const { setCursor, resetCursor } = useCursor();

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
          {/* ── Cards 01 & 02 — each a direct grid cell ─────────────── */}
          {CATEGORIES.slice(0, 2).map((cat) => (
            <motion.div key={cat.label} className={styles.card} variants={staggerItem}>
              <span className={styles.ordinal} aria-hidden="true">{cat.index}</span>
              <div className={styles.iconWrap}>{cat.icon}</div>
              <div className={styles.cardContent}>
                <h3 className={styles.label}>{cat.label}</h3>
                <p className={styles.note}>{cat.note}</p>
              </div>
              <span className={styles.chip}>Coming soon</span>
            </motion.div>
          ))}

          {/* ── Card 03 + wire + Photography — spans full width ───────── */}
          <motion.div className={styles.connectedPair} variants={staggerItem}>
            {/* Card 03 */}
            <div className={styles.card}>
              <span className={styles.ordinal} aria-hidden="true">03</span>
              <div className={styles.iconWrap}>{CATEGORIES[2].icon}</div>
              <div className={styles.cardContent}>
                <h3 className={styles.label}>{CATEGORIES[2].label}</h3>
                <p className={styles.note}>{CATEGORIES[2].note}</p>
              </div>
              <span className={styles.chipGallery}>Gallery</span>
            </div>

            {/* Wire */}
            <div className={styles.wireWrap} aria-hidden="true">
              <ElasticWire />
            </div>

            {/* Photography card */}
            <Link
              href="/gallery"
              className={styles.photoCard}
              onMouseEnter={() => setCursor("view", "VIEW")}
              onMouseLeave={resetCursor}
            >
              <span className={styles.photoCardGlow} aria-hidden="true" />

              <div className={styles.photoPreview} aria-hidden="true">
                <span className={styles.previewFrame} data-pos="1" />
                <span className={styles.previewFrame} data-pos="2" />
                <span className={styles.previewFrame} data-pos="3" />
                <span className={styles.previewFrame} data-pos="4" />
              </div>

              <div className={styles.photoBody}>
                <span className={styles.connectedBadge} aria-hidden="true">
                  <span className={styles.connectedDot} />
                  Beyond the screen
                </span>
                <h3 className={styles.label}>Photography</h3>
                <p className={styles.note}>
                  Moments I caught — streets, light, and quiet details between the noise.
                </p>
                <span className={styles.galleryLink}>
                  View gallery
                  <motion.span
                    className={styles.galleryArrow}
                    aria-hidden="true"
                    whileHover={{ x: 3, y: -3 }}
                  >↗</motion.span>
                </span>
              </div>
            </Link>
          </motion.div>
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
