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
 * of interface the project involved without claiming to depict the real product.
 *
 * Order matches data.json projects list:
 * 0 — PGCS (enterprise SSO / global ops platform)
 * 1 — Custom Ecommerce (storefront + partner app)
 * 2 — XtraChef Red Flags (bug triage / code review)
 * 3 — Employee Payroll Management (HR dashboard)
 * 4 — Virtual Game Controller (head-pose / computer vision)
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

/* ─── 0: PGCS — Enterprise SSO + global operations platform ─────────────── */
function EnterpriseAuthVisual() {
  const nodes = [
    { cx: 200, cy: 70 },
    { cx: 100, cy: 160 },
    { cx: 300, cy: 160 },
    { cx: 60,  cy: 240 },
    { cx: 150, cy: 240 },
    { cx: 260, cy: 240 },
    { cx: 340, cy: 240 },
  ];
  const edges: [number, number][] = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6],
  ];
  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="presentation">
      <rect x="20" y="20" width="360" height="260" rx="14" className={styles.frame} />

      {/* Connection lines */}
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].cx} y1={nodes[a].cy}
          x2={nodes[b].cx} y2={nodes[b].cy}
          className={styles.edgeLine}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: "easeOut" }}
        />
      ))}

      {/* Root — SSO shield */}
      <motion.circle
        cx={nodes[0].cx} cy={nodes[0].cy} r="18"
        className={styles.nodeAccent}
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Shield icon inside root */}
      <path
        d="M200 57 l-6 3 v7 c0 4 3 7 6 8 c3-1 6-4 6-8 v-7 z"
        className={styles.shieldIcon}
      />

      {/* Role nodes (mid tier) */}
      {[1, 2].map((idx) => (
        <motion.circle
          key={idx}
          cx={nodes[idx].cx} cy={nodes[idx].cy} r="13"
          className={styles.nodeMid}
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ duration: 0.45, delay: 0.25 + (idx - 1) * 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}

      {/* Leaf nodes (bottler/user entities) */}
      {[3, 4, 5, 6].map((idx, i) => (
        <motion.circle
          key={idx}
          cx={nodes[idx].cx} cy={nodes[idx].cy} r="9"
          className={styles.nodeLeaf}
          initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }}
          transition={{ duration: 0.4, delay: 0.55 + i * 0.08, ease: "easeOut" }}
        />
      ))}

      {/* Pulse ring on root */}
      <motion.circle
        cx={nodes[0].cx} cy={nodes[0].cy} r="18"
        className={styles.pulseRing}
        animate={{ r: [18, 32, 18], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* API flow bar at bottom */}
      <rect x="44" y="270" width="260" height="4" rx="2" className={styles.blockFaint} />
      <motion.rect
        x="44" y="270" width="80" height="4" rx="2"
        className={styles.blockAccent}
        animate={{ x: [44, 224, 44] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

/* ─── 1: Custom Ecommerce — Storefront + partner app + mobile ───────────── */
function StorefrontVisual() {
  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="presentation">
      <rect x="20" y="20" width="360" height="260" rx="14" className={styles.frame} />

      {/* Top nav bar */}
      <rect x="44" y="44" width="200" height="12" rx="3" className={styles.blockMuted} />
      <rect x="310" y="44" width="56" height="12" rx="10" className={styles.pillAccent} />

      {/* Product cards */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${44 + i * 108}, 72)`}>
          <motion.rect
            width="92" height="80" rx="8"
            className={styles.card}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.45, ease: "easeInOut" }}
          />
          {/* Accent stripe inside card */}
          <rect x="8" y="12" width="32" height="4" rx="2" className={styles.blockAccent} />
          <rect y="88" width="70" height="7" rx="2" className={styles.blockFaint} />
          <rect y="100" width="44" height="7" rx="2" className={styles.blockMuted} />
        </g>
      ))}

      {/* Stripe pill */}
      <rect x="44" y="190" width="80" height="16" rx="8" className={styles.blockFaint} />
      <rect x="52" y="195" width="18" height="6" rx="2" className={styles.blockAccent} />

      {/* Maps pin */}
      <circle cx="164" cy="198" r="7" className={styles.blockFaint} />
      <circle cx="164" cy="196" r="3" className={styles.blockAccent} />
      <line x1="164" y1="199" x2="164" y2="205" className={styles.crosshair} />

      {/* Mobile app outline */}
      <rect x="310" y="72" width="54" height="90" rx="8" className={styles.phoneFaint} />
      <rect x="320" y="84" width="34" height="6" rx="2" className={styles.blockFaint} />
      <rect x="320" y="96" width="24" height="6" rx="2" className={styles.blockMuted} />
      <motion.rect
        x="320" y="110" width="34" height="16" rx="4"
        className={styles.blockAccent}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Real-time ticker */}
      <rect x="44" y="220" width="260" height="4" rx="2" className={styles.blockFaint} />
      <motion.rect
        x="44" y="220" width="60" height="4" rx="2"
        className={styles.blockAccent}
        animate={{ width: [60, 200, 60] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

/* ─── 2: XtraChef Red Flags — Bug triage / code diff review ─────────────── */
function CodeReviewVisual() {
  const lines = [240, 170, 280, 130, 210, 95, 255, 180];
  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="presentation">
      <rect x="20" y="20" width="360" height="260" rx="14" className={styles.frame} />

      {/* Window chrome dots */}
      <circle cx="46" cy="44" r="4" className={styles.blockFaint} />
      <circle cx="60" cy="44" r="4" className={styles.blockFaint} />
      <circle cx="74" cy="44" r="4" className={styles.blockFaint} />

      {/* Line numbers gutter */}
      {lines.map((_, i) => (
        <rect key={`ln-${i}`} x="34" y={62 + i * 22} width="10" height="7" rx="1" className={styles.blockFaint} />
      ))}

      {/* Code lines */}
      {lines.map((w, i) => (
        <rect
          key={i}
          x="54"
          y={62 + i * 22}
          width={w}
          height="9"
          rx="3"
          className={
            i === 3 ? styles.blockAccent
            : i === 6 ? styles.blockMuted
            : styles.blockFaint
          }
        />
      ))}

      {/* Flag highlight row — the "red flag" */}
      <motion.rect
        x="28" y="120" width="344" height="24" rx="4"
        className={styles.flagRow}
        initial={{ opacity: 0.2 }}
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Flag icon */}
      <rect x="356" y="124" width="3" height="14" rx="1" className={styles.blockAccent} />
      <path d="M359 124 h10 l-3 5 h-7 z" className={styles.blockAccent} />

      {/* Diff +/- indicators */}
      <rect x="34" y="172" width="10" height="7" rx="1" className={styles.blockAccent} />
      <rect x="34" y="194" width="10" height="7" rx="1" className={styles.blockMuted} />
    </svg>
  );
}

/* ─── 3: Employee Payroll Management — HR dashboard ─────────────────────── */
function DashboardVisual() {
  const bars = [48, 72, 58, 95, 62, 100, 44];
  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="presentation">
      <rect x="20" y="20" width="360" height="260" rx="14" className={styles.frame} />

      {/* Header row */}
      <rect x="44" y="40" width="120" height="12" rx="3" className={styles.blockMuted} />
      <rect x="320" y="38" width="44" height="16" rx="8" className={styles.pillAccent} />

      {/* Bar chart — payroll amounts */}
      <g transform="translate(44, 185)">
        {bars.map((h, i) => (
          <motion.rect
            key={i}
            x={i * 34} y={-h} width="20" height={h} rx="3"
            className={i % 2 === 0 ? styles.blockAccent : styles.blockMuted}
            initial={{ scaleY: 0.2, opacity: 0.5 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "bottom" }}
          />
        ))}
        {/* Baseline */}
        <line x1="0" y1="0" x2="270" y2="0" className={styles.edgeLine} />
      </g>

      {/* Employee rows */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(44, ${200 + i * 22})`}>
          <circle cx="8" cy="8" r="6" className={styles.nodeLeaf} />
          <rect x="20" y="4" width="80" height="7" rx="2" className={styles.blockFaint} />
          {/* Role badge */}
          <rect x="200" y="2" width="44" height="11" rx="5"
            className={i === 0 ? styles.pillAccent : styles.blockFaint}
          />
        </g>
      ))}

      {/* Donut — role distribution */}
      <circle cx="330" cy="110" r="28" className={styles.ringFaint} />
      <motion.circle
        cx="330" cy="110" r="28"
        className={styles.ringAccent}
        strokeDasharray="176"
        initial={{ strokeDashoffset: 176 }}
        animate={{ strokeDashoffset: 55 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "330px 110px", rotate: "-90deg" } as React.CSSProperties}
      />
      <rect x="316" y="106" width="28" height="8" rx="2" className={styles.blockFaint} />
    </svg>
  );
}

/* ─── 4: Virtual Game Controller — head-pose / computer vision ───────────── */
function VisionVisual() {
  return (
    <svg viewBox="0 0 400 300" className={styles.svg} role="presentation">
      <rect x="20" y="20" width="360" height="260" rx="14" className={styles.frame} />

      {/* Tracking grid */}
      <g className={styles.grid} strokeWidth="0.6">
        {[1, 2, 3].map((i) => (
          <line key={`v${i}`} x1={20 + i * 90} y1="20" x2={20 + i * 90} y2="280" />
        ))}
        {[1, 2].map((i) => (
          <line key={`h${i}`} x1="20" y1={20 + i * 86.6} x2="380" y2={20 + i * 86.6} />
        ))}
      </g>

      {/* Head silhouette outline */}
      <ellipse cx="200" cy="130" rx="38" ry="46" className={styles.headOutline} />
      <ellipse cx="200" cy="168" rx="20" ry="8" className={styles.headOutline} />

      {/* Tracking target with animated movement */}
      <motion.g
        animate={{ x: [-14, 14, -14], y: [-8, 10, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="200" cy="130" r="44" className={styles.ringFaint} />
        <circle cx="200" cy="130" r="44" className={styles.ringAccentDashed} strokeDasharray="7 9" />
        {/* Crosshair */}
        <line x1="172" y1="130" x2="228" y2="130" className={styles.crosshair} />
        <line x1="200" y1="102" x2="200" y2="158" className={styles.crosshair} />
        <circle cx="200" cy="130" r="4" className={styles.dotAccent} />
      </motion.g>

      {/* Direction arrows — game controls */}
      {[
        { d: "M200 248 l-10 14 h20 z", delay: 0 },      // up (pointing down = forward)
        { d: "M160 262 l14 -10 v20 z", delay: 0.4 },    // left
        { d: "M240 262 l-14 -10 v20 z", delay: 0.8 },   // right
      ].map((arrow, i) => (
        <motion.path
          key={i}
          d={arrow.d}
          className={styles.blockAccent}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: arrow.delay, ease: "easeInOut" }}
        />
      ))}

      {/* ML label */}
      <rect x="44" y="260" width="54" height="12" rx="6" className={styles.blockFaint} />
      <rect x="52" y="264" width="18" height="4" rx="2" className={styles.blockAccent} />

      {/* Unity badge */}
      <rect x="310" y="258" width="56" height="14" rx="7" className={styles.blockFaint} />
      <rect x="318" y="262" width="20" height="6" rx="2" className={styles.blockMuted} />
    </svg>
  );
}

const VISUALS = [
  EnterpriseAuthVisual, // 0 — PGCS
  StorefrontVisual,     // 1 — Custom Ecommerce
  CodeReviewVisual,     // 2 — XtraChef Red Flags
  DashboardVisual,      // 3 — Employee Payroll Management
  VisionVisual,         // 4 — Virtual Game Controller
];
