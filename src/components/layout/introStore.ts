// A tiny external store for the intro/preloader phase. Using
// useSyncExternalStore (rather than useState + useEffect) lets the very
// first client render decide — synchronously, without an extra render or a
// hydration mismatch — whether the cinematic intro should play or be
// skipped (reduced motion, or already seen this session).
export type IntroPhase = "loading" | "revealed";

const SESSION_KEY = "portfolio-intro-seen";

let phase: IntroPhase = "loading";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function getSnapshot(): IntroPhase {
  return phase;
}

export function getServerSnapshot(): IntroPhase {
  return "loading";
}

export function subscribeIntro(callback: () => void) {
  listeners.add(callback);

  if (phase === "loading") {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY);
    if (prefersReducedMotion || alreadySeen) {
      phase = "revealed";
      emit();
    }
  }

  return () => listeners.delete(callback);
}

export function completeIntro() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // ignore storage failures (private browsing, quota)
  }
  phase = "revealed";
  emit();
}
