"use client";

import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GalleryPhoto } from "@/data/gallery";
import { lenisStore } from "@/lib/lenisStore";
import { EASE_EXPO } from "@/lib/motion/variants";
import styles from "./GalleryFullscreen.module.scss";

const CYCLE_INTERVAL = 3000;
const NAV_COOLDOWN   = 500;

function allSrcs(photo: GalleryPhoto): string[] {
  return photo.subs ? [photo.src, ...photo.subs] : [photo.src];
}

// ─────────────────────────────────────────────────────────────────────────────
// Slide variants
// ─────────────────────────────────────────────────────────────────────────────
const photoVariants: Variants = {
  enter:  (dir: number) => ({ opacity: 0, y: dir * 40, scale: 1.02 }),
  center: { opacity: 1, y: 0, scale: 1 },
  exit:   (dir: number) => ({ opacity: 0, y: -dir * 40, scale: 0.99 }),
};

const infoVariants: Variants = {
  enter:  (dir: number) => ({ opacity: 0, y: dir * 20 }),
  center: { opacity: 1, y: 0 },
  exit:   (dir: number) => ({ opacity: 0, y: -dir * 20 }),
};

interface GalleryFullscreenProps {
  photos: GalleryPhoto[];
  initialIndex: number;
  onClose: () => void;
}

export function GalleryFullscreen({ photos, initialIndex, onClose }: GalleryFullscreenProps) {
  const [photoIdx, setPhotoIdx]   = useState(initialIndex);
  const [subIdx, setSubIdx]       = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  // ── Stable refs so event handlers never go stale ──────────────────────────
  const lockedRef    = useRef(false);
  const photoIdxRef  = useRef(photoIdx);
  const subIdxRef    = useRef(subIdx);
  const touchStartY  = useRef<number | null>(null);
  const onCloseRef   = useRef(onClose);

  // Keep refs in sync with state
  photoIdxRef.current = photoIdx;
  subIdxRef.current   = subIdx;
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  const photo    = photos[photoIdx];
  const srcs     = useMemo(() => allSrcs(photo), [photo]);
  const srcsRef  = useRef(srcs);
  srcsRef.current = srcs;

  const activeSrc = srcs[subIdx] ?? srcs[0];

  // ── Auto-cycle subs ───────────────────────────────────────────────────────
  useEffect(() => {
    if (srcs.length <= 1) return;
    const timer = window.setInterval(() => {
      if (lockedRef.current) return;
      setSubIdx((prev) => (prev + 1) % srcsRef.current.length);
    }, CYCLE_INTERVAL);
    return () => window.clearInterval(timer);
    // Re-run only when moving to a photo with a different number of subs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcs.length]);

  // Reset sub to 0 on photo change
  useEffect(() => { setSubIdx(0); }, [photoIdx]);

  // ── Core navigation — reads everything from refs, no stale closures ───────
  // Returns the new [photoIdx, subIdx, direction] as a tuple so we can
  // apply all three state updates in a single synchronous batch.
  const navigate = useCallback((delta: 1 | -1) => {
    if (lockedRef.current) return;

    const curPhoto  = photoIdxRef.current;
    const curSub    = subIdxRef.current;
    const curSrcs   = srcsRef.current;
    const nextSub   = curSub + delta;

    // ── Case 1: still within current photo's subs ────────────────────────
    if (nextSub >= 0 && nextSub < curSrcs.length) {
      lockedRef.current = true;
      setDirection(delta);
      setSubIdx(nextSub);
      window.setTimeout(() => { lockedRef.current = false; }, NAV_COOLDOWN);
      return;
    }

    // ── Case 2: need to cross to next/prev main photo ────────────────────
    const nextPhoto = curPhoto + delta;
    if (nextPhoto < 0 || nextPhoto >= photos.length) return; // already at edge

    // Compute which sub of the target photo to land on
    const targetSrcs   = allSrcs(photos[nextPhoto]);
    const landingSub   = delta === 1
      ? 0                          // going forward → first sub
      : targetSrcs.length - 1;    // going backward → last sub of target

    lockedRef.current = true;
    setDirection(delta);
    setPhotoIdx(nextPhoto);
    // subIdx will be reset to 0 by the photoIdx effect; for the backward case
    // we immediately override it after the photo state is applied:
    if (delta === -1 && targetSrcs.length > 1) {
      // Schedule after React flushes the photoIdx update
      window.setTimeout(() => {
        setSubIdx(landingSub);
      }, 0);
    }
    window.setTimeout(() => { lockedRef.current = false; }, NAV_COOLDOWN);
  // photos.length is stable; this callback never needs to be recreated
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos.length]);

  // ── Wire events exactly once — navigate is stable ─────────────────────────
  useEffect(() => {
    lenisStore.instance?.stop();
    document.body.style.overflow = "hidden";
    document.documentElement.setAttribute("data-fs", "1");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onCloseRef.current(); return; }
      if (e.key === "ArrowDown"  || e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowUp"    || e.key === "ArrowLeft")  navigate(-1);
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 8) return;
      navigate(e.deltaY > 0 ? 1 : -1);
    };
    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const delta = touchStartY.current - e.changedTouches[0].clientY;
      touchStartY.current = null;
      if (Math.abs(delta) < 40) return;
      navigate(delta > 0 ? 1 : -1);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      lenisStore.instance?.start();
      document.body.style.overflow = "";
      document.documentElement.removeAttribute("data-fs");
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [navigate]); // navigate never changes (photos.length is fixed)

  // ── Flat counter across all subs ──────────────────────────────────────────
  const flatTotal = useMemo(
    () => photos.reduce((sum, p) => sum + allSrcs(p).length, 0),
    [photos],
  );
  const flatPos = useMemo(() => {
    let pos = 0;
    for (let i = 0; i < photoIdx; i++) pos += allSrcs(photos[i]).length;
    return pos + subIdx + 1;
  }, [photos, photoIdx, subIdx]);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      onClick={onClose}
      role="button"
      tabIndex={0}
      aria-label="Close preview"
    >
      <div className={styles.panel}>

        {/* ── Image side ── */}
        <div className={styles.imageSide}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={photoIdx}
              className={styles.imageWrap}
              custom={direction}
              variants={photoVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: EASE_EXPO }}
            >
              {/* Sub crossfade */}
              <AnimatePresence mode="sync">
                <motion.div
                  key={activeSrc}
                  className={styles.imageLayer}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: "easeInOut" }}
                >
                  <Image
                    src={activeSrc}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 860px) 100vw, 60vw"
                    className={styles.image}
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Sub dot indicators */}
              {srcs.length > 1 && (
                <div className={styles.subDots} aria-hidden="true">
                  {srcs.map((_, di) => (
                    <span key={di} className={styles.subDot} data-active={di === subIdx} />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Info side ── */}
        <div className={styles.infoSide}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={photoIdx}
              className={styles.info}
              custom={direction}
              variants={infoVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: EASE_EXPO, delay: 0.06 }}
            >
              <p className={styles.location}>
                <span className={styles.locationDot} aria-hidden="true" />
                {photo.location}
              </p>
              <h2 className={styles.title}>{photo.title}</h2>
              <p className={styles.description}>{photo.description}</p>
            </motion.div>
          </AnimatePresence>

          <div className={styles.footer}>
            <span className={styles.counter}>
              {String(flatPos).padStart(2, "0")} / {String(flatTotal).padStart(2, "0")}
            </span>
            <span className={styles.hint}>Scroll to browse · Click to close</span>
          </div>
        </div>

        {/* Close icon */}
        <span className={styles.closeIcon} aria-hidden="true">
          <i /><i />
        </span>
      </div>
    </motion.div>
  );
}
