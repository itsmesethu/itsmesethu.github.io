import type Lenis from "lenis";

/**
 * Module-level handle to the active Lenis instance so any component
 * (navigation, back-to-top, etc.) can trigger a smooth scroll without
 * prop-drilling or re-instantiating Lenis.
 */
export const lenisStore: { instance: Lenis | null } = { instance: null };

export function scrollToTarget(target: string | HTMLElement | number, offset = 0) {
  const lenis = lenisStore.instance;
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.2 });
    return;
  }

  if (typeof target === "string") {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (typeof target !== "number") {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.scrollTo({ top: target, behavior: "smooth" });
  }
}
