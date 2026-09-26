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

interface ScrollRevealBlockProps {
  paragraphs: string[];
  paragraphClassName?: string;
}

/**
 * Renders multiple paragraphs as a single scroll-reveal unit.
 * All words across all paragraphs animate on a shared scroll progress
 * tracked on the containing block — so they reveal together as one
 * continuous reading experience rather than paragraph-by-paragraph.
 */
export function ScrollRevealBlock({ paragraphs, paragraphClassName }: ScrollRevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.6"],
  });

  // Flatten all words across all paragraphs with paragraph boundaries
  const allWords: { word: string; paraIndex: number }[] = [];
  for (let p = 0; p < paragraphs.length; p++) {
    const words = paragraphs[p].split(" ");
    for (const word of words) {
      allWords.push({ word, paraIndex: p });
    }
  }

  const total = allWords.length;
  let wordCursor = 0;

  return (
    <div ref={ref}>
      {paragraphs.map((para, pIdx) => {
        const words = para.split(" ");
        const paraStart = wordCursor;
        wordCursor += words.length;

        return (
          <p key={pIdx} className={paragraphClassName}>
            {words.map((word, wIdx) => {
              const globalIdx = paraStart + wIdx;
              const start = globalIdx / total;
              const end = Math.min(1, (globalIdx + 1) / total + 0.02);
              return (
                <Word
                  key={`${pIdx}-${wIdx}-${word}`}
                  progress={scrollYProgress}
                  range={[start, end]}
                >
                  {word}
                </Word>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}
