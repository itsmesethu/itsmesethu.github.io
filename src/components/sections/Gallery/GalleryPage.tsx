"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { galleryPhotos } from "@/data/gallery";
import { RevealText } from "@/components/ui/RevealText";
import { useCursor } from "@/components/layout/CursorContext";
import { EASE_EXPO } from "@/lib/motion/variants";
import { GalleryCollage } from "./GalleryCollage";
import { GalleryFullscreen } from "./GalleryFullscreen";
import styles from "./GalleryPage.module.scss";

// Fisher-Yates shuffle — returns a new array, never mutates the original.
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function GalleryPage() {
  const { setCursor, resetCursor } = useCursor();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Shuffled once per mount — stable for the whole session.
  // Empty deps array: runs exactly once when the component first mounts.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const photos = useMemo(() => shuffle(galleryPhotos), []);

  return (
    <main className={styles.main}>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className={`container ${styles.header}`}>
        <motion.div
          className={styles.headerMeta}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.1 }}
        >
          <Link
            href="/#more"
            className={styles.back}
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
          >
            ← Back
          </Link>
          <span className={styles.count}>{photos.length} frames</span>
        </motion.div>

        <h1 className={styles.title}>
          <RevealText text="Through" as="span" className={styles.titleLine} delay={0} />
          <span className={styles.titleLineItalic}>
            <RevealText text="the lens" as="span" className={styles.titleLineInner} delay={0.1} />
          </span>
        </h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.3 }}
        >
          Moments I caught — streets, light, and quiet details between the noise.
        </motion.p>

        <motion.div
          className={styles.divider}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: EASE_EXPO, delay: 0.4 }}
        />
      </div>

      {/* ── Collage grid ───────────────────────────────────────────────── */}
      <div className={`container ${styles.gridWrap}`}>
        <GalleryCollage photos={photos} onSelect={setOpenIndex} />
      </div>

      {/* ── Footer note ────────────────────────────────────────────────── */}
      <motion.div
        className={`container ${styles.footer}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className={styles.footerNote}>
          Shot on Mobile · all photographs are personal and doesn't have any copyrighted contents.
        </p>
      </motion.div>

      {/* ── Fullscreen preview ─────────────────────────────────────────── */}
      <AnimatePresence>
        {openIndex !== null && (
          <GalleryFullscreen
            photos={photos}
            initialIndex={openIndex}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
