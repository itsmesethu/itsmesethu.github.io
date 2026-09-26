"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { EASE_EXPO } from "@/lib/motion/variants";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, clipPath: "inset(0 0 4% 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
        exit={{ opacity: 0, transition: { duration: 0.25, ease: EASE_EXPO } }}
        transition={{ duration: 0.55, ease: EASE_EXPO }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
