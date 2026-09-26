"use client";

import { motion, type Variants } from "motion/react";
import { EASE_EXPO } from "@/lib/motion/variants";

type RevealTextTag = "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4";

interface RevealTextProps {
  text: string;
  as?: RevealTextTag;
  className?: string;
  by?: "words" | "chars";
  delay?: number;
  stagger?: number;
  once?: boolean;
}

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const item: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.85, ease: EASE_EXPO } },
};

export function RevealText({
  text,
  as: Component = "span",
  className,
  by = "words",
  delay = 0,
  stagger = 0.05,
  once = true,
}: RevealTextProps) {
  const pieces = by === "words" ? text.split(" ") : text.split("");

  return (
    <Component className={className} aria-label={text}>
      <motion.span
        style={{ display: "inline" }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-10% 0% -10% 0%" }}
        variants={container(stagger, delay)}
        aria-hidden="true"
      >
        {pieces.map((piece, index) => (
          <span
            key={index}
            style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}
          >
            <motion.span style={{ display: "inline-block" }} variants={item}>
              {piece === "" ? "\u00A0" : piece}
              {by === "words" && index < pieces.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Component>
  );
}
