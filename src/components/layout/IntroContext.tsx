"use client";

import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { completeIntro, getServerSnapshot, getSnapshot, subscribeIntro, type IntroPhase } from "./introStore";

interface IntroContextValue {
  phase: IntroPhase;
  complete: () => void;
}

const IntroContext = createContext<IntroContextValue | null>(null);

export function IntroProvider({ children }: { children: ReactNode }) {
  const phase = useSyncExternalStore(subscribeIntro, getSnapshot, getServerSnapshot);

  const value = useMemo<IntroContextValue>(
    () => ({ phase, complete: completeIntro }),
    [phase],
  );

  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export function useIntro() {
  const ctx = useContext(IntroContext);
  if (!ctx) throw new Error("useIntro must be used within an IntroProvider");
  return ctx;
}
