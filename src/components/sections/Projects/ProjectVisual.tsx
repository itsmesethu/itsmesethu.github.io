"use client";

import { motion } from "motion/react";
import styles from "./ProjectVisual.module.scss";

interface ProjectVisualProps {
  variant: number;
  className?: string;
}

/**
 * Abstract, hand-composed visual representations of each project's domain.
 * These are intentionally NOT screenshots — the underlying data has no
 * imagery, so each is a lightweight SVG/CSS composition evoking the kind
 * of interface the project involved (storefront, code review, dashboard,
 * computer vision) without claiming to depict the real product.
 */
export function ProjectVisual({ variant, className }: ProjectVisualProps) {
  const Visual = VISUALS[variant % VISUALS.length];
  return (
    <div className={`${styles.stage} ${className ?? ""}`}>
      <Visual />
      <span className={styles.badge}>Abstract visualization</span>
    </div>
  );
}

function StorefrontVisual() {
  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="presentation">
      <rect x="20" y="20" width="360" height="260" rx="14" className={styles.frame} />
      <rect x="44" y="48" width="140" height="16" rx="4" className={styles.blockMuted} />
      <rect x="44" y="76" width="90" height="10" rx="3" className={styles.blockFaint} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${44 + i * 108}, 108)`}>
          <motion.rect
            width="92"
            height="92"
            rx="10"
            className={styles.card}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
          />
          <rect y="100" width="60" height="8" rx="2" className={styles.blockFaint} />
          <rect y="114" width="36" height="8" rx="2" className={styles.blockAccent} />
        </g>
      ))}
      <rect x="44" y="240" width="130" height="20" rx="10" className={styles.pillAccent} />
    </svg>
  );
}

function CodeReviewVisual() {
  const lines = [220, 160, 260, 120, 200, 90, 240];
  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="presentation">
      <rect x="20" y="20" width="360" height="260" rx="14" className={styles.frame} />
      <circle cx="46" cy="44" r="4" className={styles.blockFaint} />
      <circle cx="60" cy="44" r="4" className={styles.blockFaint} />
      <circle cx="74" cy="44" r="4" className={styles.blockFaint} />
      {lines.map((w, i) => (
        <rect
          key={i}
          x="44"
          y={68 + i * 26}
          width={w}
          height="9"
          rx="3"
          className={i === 3 ? styles.blockAccent : styles.blockMuted}
        />
      ))}
      <motion.rect
        x="34"
        y="180"
        width="332"
        height="26"
        rx="6"
        className={styles.flagRow}
        initial={{ opacity: 0.3 }}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function DashboardVisual() {
  const bars = [40, 70, 55, 90, 65, 100, 48];
  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="presentation">
      <rect x="20" y="20" width="360" height="260" rx="14" className={styles.frame} />
      <g transform="translate(44, 180)">
        {bars.map((h, i) => (
          <motion.rect
            key={i}
            x={i * 32}
            y={-h}
            width="18"
            height={h}
            rx="3"
            className={i % 3 === 0 ? styles.blockAccent : styles.blockMuted}
            initial={{ scaleY: 0.3, opacity: 0.6 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "bottom" }}
          />
        ))}
      </g>
      <circle cx="300" cy="90" r="34" className={styles.ringFaint} />
      <motion.circle
        cx="300"
        cy="90"
        r="34"
        className={styles.ringAccent}
        strokeDasharray="214"
        initial={{ strokeDashoffset: 214 }}
        animate={{ strokeDashoffset: 60 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

function VisionVisual() {
  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="presentation">
      <rect x="20" y="20" width="360" height="260" rx="14" className={styles.frame} />
      <g stroke="currentColor" className={styles.grid} strokeWidth="0.5">
        {[1, 2, 3].map((i) => (
          <line key={`v${i}`} x1={20 + i * 90} y1="20" x2={20 + i * 90} y2="280" />
        ))}
        {[1, 2].map((i) => (
          <line key={`h${i}`} x1="20" y1={20 + i * 86.6} x2="380" y2={20 + i * 86.6} />
        ))}
      </g>
      <motion.g
        initial={{ x: -18, y: -10 }}
        animate={{ x: [-18, 18, -18], y: [-10, 12, -10] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="200" cy="150" r="46" className={styles.ringFaint} />
        <circle cx="200" cy="150" r="46" className={styles.ringAccentDashed} strokeDasharray="6 8" />
        <circle cx="200" cy="150" r="3.5" className={styles.dotAccent} />
        <line x1="170" y1="150" x2="230" y2="150" className={styles.crosshair} />
        <line x1="200" y1="120" x2="200" y2="180" className={styles.crosshair} />
      </motion.g>
    </svg>
  );
}

const VISUALS = [StorefrontVisual, CodeReviewVisual, DashboardVisual, VisionVisual];
