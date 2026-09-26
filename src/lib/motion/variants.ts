import type { Transition, Variants } from "motion/react";

// ============================================================================
// Central motion system. Every entrance/exit animation across the site
// should reuse one of these variants (or the transition presets below)
// rather than inventing bespoke timing per component.
// ============================================================================

export const EASE_OUT: Transition["ease"] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: Transition["ease"] = [0.65, 0, 0.35, 1];
export const EASE_EXPO: Transition["ease"] = [0.19, 1, 0.22, 1];

export const transitions = {
  fast: { duration: 0.25, ease: EASE_OUT } satisfies Transition,
  normal: { duration: 0.6, ease: EASE_OUT } satisfies Transition,
  slow: { duration: 1, ease: EASE_EXPO } satisfies Transition,
  spring: { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } satisfies Transition,
  springSoft: { type: "spring", stiffness: 140, damping: 22, mass: 1 } satisfies Transition,
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.normal },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: transitions.normal },
};

export const fadeUpLarge: Variants = {
  hidden: { opacity: 0, y: 64 },
  visible: { opacity: 1, y: 0, transition: transitions.slow },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -28 },
  visible: { opacity: 1, y: 0, transition: transitions.normal },
};

export const clipReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  visible: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.9, ease: EASE_EXPO } },
};

export const clipRevealX: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: { clipPath: "inset(0 0% 0 0)", transition: { duration: 0.9, ease: EASE_EXPO } },
};

export const textReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: { opacity: 1, y: "0%", transition: { duration: 0.8, ease: EASE_EXPO } },
};

export const imageReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", scale: 1.15 },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    scale: 1,
    transition: { duration: 1.1, ease: EASE_EXPO },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: transitions.normal },
};

export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitions.normal },
};

export const viewportOnce = { once: true, margin: "-10% 0% -10% 0%" };
export const viewportRepeat = { once: false, margin: "-15% 0% -15% 0%" };
