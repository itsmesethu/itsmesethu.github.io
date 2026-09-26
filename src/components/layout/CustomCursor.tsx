"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useIsTouchDevice } from "@/lib/hooks/useMediaQuery";
import { useCursor } from "@/components/layout/CursorContext";
import styles from "./CustomCursor.module.scss";

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const { variant, label } = useCursor();
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springConfig = { stiffness: 500, damping: 40, mass: 0.6 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    if (isTouch) return;
    document.documentElement.setAttribute("data-cursor", "custom");

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      document.documentElement.removeAttribute("data-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [isTouch, visible, x, y]);

  if (isTouch) return null;

  return (
    <motion.div
      className={styles.cursor}
      data-variant={variant}
      aria-hidden="true"
      style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className={styles.ring}
        animate={{
          width: variant === "default" ? 8 : variant === "drag" ? 88 : 64,
          height: variant === "default" ? 8 : variant === "drag" ? 88 : 64,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        {label ? <span className={styles.label}>{label}</span> : null}
      </motion.div>
    </motion.div>
  );
}
