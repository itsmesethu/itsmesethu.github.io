"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

interface WordProps {
  progress: MotionValue<number>;
  range: [number, number];
  children: string;
}

function Word({ progress, range, children }: WordProps) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return (
    <motion.span style={{ opacity }} className="scroll-reveal-word">
      {children}{" "}
    </motion.span>
  );
}

interface ScrollRevealParagraphProps {
  text: string;
  className?: string;
}

/**
 * A paragraph whose words gradually shift from muted to fully emphasized
 * as the reader scrolls through it — a restrained "reading spotlight"
 * rather than a full opacity fade.
 */
export function ScrollRevealParagraph({ text, className }: ScrollRevealParagraphProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.25"],
  });

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, (i + 1) / words.length + 0.03);
        return (
          <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}
