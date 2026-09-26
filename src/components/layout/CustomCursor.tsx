"use client";

import { motion, useMotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { useIsTouchDevice } from "@/lib/hooks/useMediaQuery";
import { useCursor } from "@/components/layout/CursorContext";
import styles from "./CustomCursor.module.scss";

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const { variant, label } = useCursor();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isTouch) return;
    document.documentElement.setAttribute("data-cursor", "custom");

    let rafId: number;

    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
        opacity.set(1);
      });
    };
    const handleLeave = () => opacity.set(0);
    const handleEnter = () => opacity.set(1);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    document.documentElement.addEventListener("mouseenter", handleEnter);

    return () => {
      document.documentElement.removeAttribute("data-cursor");
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.removeEventListener("mouseenter", handleEnter);
    };
  }, [isTouch, x, y, opacity]);

  if (isTouch) return null;

  const ringSize = variant === "default" ? 8 : variant === "drag" ? 88 : 64;

  return (
    <motion.div
      ref={cursorRef}
      className={styles.cursor}
      data-variant={variant}
      aria-hidden="true"
      style={{ x, y, opacity }}
    >
      <motion.div
        className={styles.ring}
        animate={{ width: ringSize, height: ringSize }}
        transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.5 }}
      >
        {label ? <span className={styles.label}>{label}</span> : null}
      </motion.div>
    </motion.div>
  );
}
