"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { type GalleryPhoto } from "@/data/gallery";
import { useCursor } from "@/components/layout/CursorContext";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/motion/variants";
import styles from "./GalleryCollage.module.scss";

const CYCLE_INTERVAL = 3000;

function allSrcs(photo: GalleryPhoto): string[] {
  return photo.subs ? [photo.src, ...photo.subs] : [photo.src];
}

// ─────────────────────────────────────────────────────────────────────────────
// Probe each image's natural aspect ratio from the browser (primary src only).
// ─────────────────────────────────────────────────────────────────────────────
function useNaturalRatios(photos: GalleryPhoto[]): Map<string, number> {
  const [ratios, setRatios] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    photos.forEach((photo) => {
      const img = new window.Image();
      const resolve = (ratio: number) =>
        setRatios((prev) => (prev.has(photo.id) ? prev : new Map(prev).set(photo.id, ratio)));
      img.onload  = () => resolve(img.naturalWidth / img.naturalHeight);
      img.onerror = () => resolve(0.8);
      img.src = photo.src;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ratios;
}

// ─────────────────────────────────────────────────────────────────────────────
// Auto-cycler hook for collage cards.
// Advances every CYCLE_INTERVAL ms when there are multiple srcs.
// Memoises the srcs array so the interval is created exactly once per card.
// ─────────────────────────────────────────────────────────────────────────────
function useAutoCycler(photo: GalleryPhoto) {
  // Stable array reference — only changes when photo identity changes
  const srcs = useMemo(() => allSrcs(photo), [photo]);
  const [idx, setIdx] = useState(0);

  // Reset when switching to a new photo
  const prevIdRef = useRef(photo.id);
  if (prevIdRef.current !== photo.id) {
    prevIdRef.current = photo.id;
    // Can't call setState during render, defer to effect below
  }
  useEffect(() => { setIdx(0); }, [photo.id]);

  // Advance on interval
  useEffect(() => {
    if (srcs.length <= 1) return;
    const timer = window.setInterval(
      () => setIdx((prev) => (prev + 1) % srcs.length),
      CYCLE_INTERVAL,
    );
    return () => window.clearInterval(timer);
  }, [srcs.length]); // srcs.length is stable between renders

  return { src: srcs[idx], idx, total: srcs.length, srcs };
}

// ─────────────────────────────────────────────────────────────────────────────
// Single collage card — own component so each card owns its cycler state
// ─────────────────────────────────────────────────────────────────────────────
interface CardProps {
  photo: GalleryPhoto;
  ratio: number | undefined;
  index: number;
  onSelect: (i: number) => void;
  setCursor: (variant: "view", label: string) => void;
  resetCursor: () => void;
}

function CollageCard({ photo, ratio, index, onSelect, setCursor, resetCursor }: CardProps) {
  const { src: activeSrc, idx: subIdx, total, srcs } = useAutoCycler(photo);

  return (
    <motion.button
      type="button"
      className={styles.item}
      variants={staggerItem}
      onClick={() => onSelect(index)}
      onMouseEnter={() => setCursor("view", "VIEW")}
      onMouseLeave={resetCursor}
      aria-label={`Open ${photo.title}`}
    >
      <div
        className={styles.itemInner}
        data-ready={ratio !== undefined}
        style={{ aspectRatio: ratio ?? 0.8 }}
      >
        {/* Cycling image with crossfade */}
        <div className={styles.imageWrap}>
          <AnimatePresence mode="sync">
            <motion.div
              key={activeSrc}
              className={styles.imageLayer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            >
              <Image
                src={activeSrc}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, (max-width: 1120px) 34vw, 25vw"
                className={styles.image}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Skeleton shimmer */}
        <span className={styles.skeleton} aria-hidden="true" />

        {/* Dot indicators */}
        {total > 1 && (
          <div className={styles.dots} aria-hidden="true">
            {srcs.map((_, di) => (
              <span key={di} className={styles.dot} data-active={di === subIdx} />
            ))}
          </div>
        )}

        {/* Hover overlay (CSS-only) */}
        <div className={styles.overlay}>
          <div className={styles.overlayContent}>
            <span className={styles.overlayLocation}>{photo.location}</span>
            <span className={styles.overlayTitle}>{photo.title}</span>
          </div>
          <span className={styles.overlayExpand} aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M1 5V1H5"   stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 1H13V5"  stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13 9V13H9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 13H1V9"  stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>
    </motion.button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main collage grid
// ─────────────────────────────────────────────────────────────────────────────
interface GalleryCollageProps {
  photos: GalleryPhoto[];
  onSelect: (index: number) => void;
}

export function GalleryCollage({ photos, onSelect }: GalleryCollageProps) {
  const { setCursor, resetCursor } = useCursor();
  const ratios = useNaturalRatios(photos);

  return (
    <motion.div
      className={styles.grid}
      variants={staggerContainer(0.06, 0.05)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {photos.map((photo, i) => (
        <CollageCard
          key={photo.id}
          photo={photo}
          ratio={ratios.get(photo.id)}
          index={i}
          onSelect={onSelect}
          setCursor={setCursor}
          resetCursor={resetCursor}
        />
      ))}
    </motion.div>
  );
}
