"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type CursorVariant = "default" | "hover" | "view" | "drag" | "external";

interface CursorContextValue {
  variant: CursorVariant;
  label: string | null;
  setCursor: (variant: CursorVariant, label?: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState<string | null>(null);

  const setCursor = useCallback((next: CursorVariant, nextLabel?: string) => {
    setVariant(next);
    setLabel(nextLabel ?? null);
  }, []);

  const resetCursor = useCallback(() => {
    setVariant("default");
    setLabel(null);
  }, []);

  const value = useMemo(
    () => ({ variant, label, setCursor, resetCursor }),
    [variant, label, setCursor, resetCursor],
  );

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) throw new Error("useCursor must be used within a CursorProvider");
  return ctx;
}
