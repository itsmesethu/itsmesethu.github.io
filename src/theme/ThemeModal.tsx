"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";
import { useTheme } from "./ThemeProvider";
import { THEME_PRESETS } from "./theme.presets";
import type { ThemeMode, ThemeState, ThemeTokens } from "./theme.types";
import { resolveMode } from "./themeUtils";
import styles from "./ThemeModal.module.scss";

const MODES: { id: ThemeMode; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
];

const SHAPES: { id: ThemeState["radius"]; label: string }[] = [
  { id: "sharp", label: "Sharp" },
  { id: "soft", label: "Soft" },
  { id: "rounded", label: "Rounded" },
];

const CUSTOM_FIELDS: { key: keyof ThemeTokens; label: string }[] = [
  { key: "background", label: "Background" },
  { key: "foreground", label: "Text" },
  { key: "muted", label: "Secondary text" },
  { key: "accent", label: "Accent" },
  { key: "surface", label: "Surface" },
  { key: "border", label: "Border" },
];

export function ThemeModal() {
  const {
    state,
    presetOrder,
    setPreset,
    setMode,
    setRadius,
    setCustomToken,
    resetCustom,
    isModalOpen,
    closeModal,
  } = useTheme();

  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isModalOpen) return;

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen, closeModal]);

  useFocusTrap(panelRef, isModalOpen);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={closeModal}
        >
          <motion.div
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="appearance-title"
            ref={panelRef}
            tabIndex={-1}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.96, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 16, scale: 0.97, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
          >
            <motion.div
              className={styles.inner}
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
            >
              <motion.div
                className={styles.header}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              >
                <h2 id="appearance-title" className={styles.title}>
                  Appearance
                </h2>
                <button type="button" className={styles.close} onClick={closeModal} aria-label="Close appearance settings">
                  <span />
                  <span />
                </button>
              </motion.div>

              <motion.section
                className={styles.section}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              >
                <p className={styles.sectionLabel}>Presets</p>
                <div className={styles.presetGrid}>
                  {presetOrder.map((id) => {
                    const isCustom = id === "custom";
                    const swatchTokens = isCustom
                      ? state.custom
                      : THEME_PRESETS[id][resolveMode(state.mode)];
                    const label = isCustom ? "Custom" : THEME_PRESETS[id].label;
                    return (
                      <button
                        key={id}
                        type="button"
                        className={styles.presetCard}
                        data-active={state.presetId === id}
                        onClick={() => setPreset(id)}
                      >
                        <span
                          className={styles.swatch}
                          style={{
                            background: swatchTokens.background,
                            borderColor: swatchTokens.border,
                          }}
                        >
                          <span className={styles.swatchAccent} style={{ background: swatchTokens.accent }} />
                        </span>
                        <span className={styles.presetLabel}>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.section>

              <motion.section
                className={styles.section}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                data-disabled={state.presetId === "custom"}
              >
                <p className={styles.sectionLabel}>Mode</p>
                <div className={styles.segmented}>
                  {MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      data-active={state.mode === m.id}
                      onClick={() => setMode(m.id)}
                      disabled={state.presetId === "custom"}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </motion.section>

              <motion.section
                className={styles.section}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              >
                <p className={styles.sectionLabel}>Shape</p>
                <div className={styles.segmented}>
                  {SHAPES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      data-active={state.radius === s.id}
                      onClick={() => setRadius(s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </motion.section>

              <motion.section
                className={styles.section}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              >
                <div className={styles.customHeader}>
                  <p className={styles.sectionLabel}>Custom</p>
                  <button type="button" className={styles.resetButton} onClick={resetCustom}>
                    Reset
                  </button>
                </div>
                <div className={styles.customGrid}>
                  {CUSTOM_FIELDS.map((field) => (
                    <label key={field.key} className={styles.colorRow}>
                      <span className={styles.colorLabel}>{field.label}</span>
                      <span className={styles.colorInputWrap}>
                        <input
                          type="color"
                          value={toHex(state.custom[field.key])}
                          onChange={(e) => setCustomToken(field.key, e.target.value)}
                          aria-label={field.label}
                        />
                        <span className={styles.colorHex}>{toHex(state.custom[field.key])}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </motion.section>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function toHex(value: string): string {
  if (value.startsWith("#")) return value;
  return "#0a0a09";
}
