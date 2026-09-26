"use client";

import { AnimatePresence, motion, animate } from "motion/react";
import { useEffect, useState } from "react";
import { useIntro } from "@/components/layout/IntroContext";
import { LogoMark } from "@/components/ui/LogoMark";
import styles from "./Preloader.module.scss";

export function Preloader() {
  const { phase, complete } = useIntro();
  const [renderPreloader, setRenderPreloader] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase !== "loading") return;

    const controls = animate(0, 100, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setProgress(Math.round(latest)),
      onComplete: () => {
        window.setTimeout(complete, 220);
      },
    });

    return () => controls.stop();
  }, [phase, complete]);

  useEffect(() => {
    if (phase === "revealed") {
      const timeout = window.setTimeout(() => setRenderPreloader(false), 900);
      return () => window.clearTimeout(timeout);
    }
  }, [phase]);

  if (!renderPreloader) return null;

  return (
    <AnimatePresence>
      {phase === "loading" && (
        <motion.div
          className={styles.preloader}
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.85, ease: [0.19, 1, 0.22, 1] },
          }}
        >
          <div className={styles.mark}>
            <LogoMark size={96} />
          </div>
          <div className={styles.counter}>
            <span>{progress}</span>
            <span>%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
