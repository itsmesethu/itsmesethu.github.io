"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";
import { useIsTouchDevice } from "@/lib/hooks/useMediaQuery";
import { useCursor } from "@/components/layout/CursorContext";
import styles from "./CustomCursor.module.scss";

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const { variant, label } = useCursor();

  // Both dot and ring snap to raw mouse — no lag on dot, tight spring on ring
  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  // Ring spring: high stiffness so it feels responsive, slight lag for style
  const ringX = useSpring(mouseX, { stiffness: 600, damping: 40, mass: 0.15 });
  const ringY = useSpring(mouseY, { stiffness: 600, damping: 40, mass: 0.15 });

  const opacity = useMotionValue(0);

  useEffect(() => {
    if (isTouch) return;
    document.documentElement.setAttribute("data-cursor", "custom");

    // Set motion values directly — no rAF wrapper; Framer schedules its own paint
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      opacity.set(1);
    };
    const handleLeave = () => opacity.set(0);
    const handleEnter = () => opacity.set(1);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    document.documentElement.addEventListener("mouseenter", handleEnter);

    return () => {
      document.documentElement.removeAttribute("data-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.removeEventListener("mouseenter", handleEnter);
    };
  }, [isTouch, mouseX, mouseY, opacity]);

  if (isTouch) return null;

  const isHover = variant === "hover" || variant === "view" || variant === "external";
  const isDrag = variant === "drag";

  return (
    <>
      {/* Ring — follows with a very tight spring so it feels alive but not laggy */}
      <motion.div
        className={styles.ring}
        aria-hidden="true"
        style={{ x: ringX, y: ringY, opacity }}
        animate={{
          width:  isDrag ? 64 : isHover ? 40 : 32,
          height: isDrag ? 64 : isHover ? 40 : 32,
          borderColor: isHover || isDrag
            ? "color-mix(in srgb, var(--color-accent) 85%, transparent)"
            : "color-mix(in srgb, var(--color-foreground) 40%, transparent)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.2 }}
      >
        {label ? <span className={styles.label}>{label}</span> : null}
      </motion.div>

      {/* Dot — always visible, snaps instantly to mouse */}
      <motion.div
        className={styles.dot}
        aria-hidden="true"
        style={{ x: mouseX, y: mouseY, opacity }}
        animate={{
          // Dot stays visible; grows slightly on hover instead of disappearing
          scale: isDrag ? 1.6 : isHover ? 1.4 : 1,
          backgroundColor: isHover || isDrag
            ? "var(--color-accent)"
            : "var(--color-foreground)",
        }}
        transition={{ type: "spring", stiffness: 800, damping: 40 }}
      />
    </>
  );
}
