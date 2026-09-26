"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_CUSTOM_TOKENS, PRESET_ORDER, THEME_PRESETS } from "./theme.presets";
import type { PresetId, ResolvedMode, ThemeMode, ThemeState, ThemeTokens } from "./theme.types";
import {
  applyThemeToDom,
  deriveCustomTokens,
  loadThemeState,
  resolveMode,
  resolveTokens,
  saveThemeState,
} from "./themeUtils";

interface ThemeContextValue {
  state: ThemeState;
  resolvedMode: ResolvedMode;
  tokens: ThemeTokens;
  presets: typeof THEME_PRESETS;
  presetOrder: PresetId[];
  setPreset: (id: PresetId) => void;
  setMode: (mode: ThemeMode) => void;
  setRadius: (radius: ThemeState["radius"]) => void;
  setCustomToken: (key: keyof ThemeTokens, value: string) => void;
  resetCustom: () => void;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Lazy-init reads localStorage directly. This never causes a hydration
  // mismatch because ThemeProvider's own JSX doesn't branch on the token
  // values — they're only ever applied imperatively to the DOM below, and
  // the bootstrap script has already painted the correct theme pre-hydration.
  const [state, setState] = useState<ThemeState>(loadThemeState);
  const [isModalOpen, setModalOpen] = useState(false);

  // Keep in sync with system preference changes while mode === "system".
  useEffect(() => {
    if (state.mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => applyThemeToDom(state);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, [state]);

  useEffect(() => {
    applyThemeToDom(state);
    saveThemeState(state);
  }, [state]);

  const setPreset = useCallback((id: PresetId) => {
    setState((prev) => ({ ...prev, presetId: id }));
  }, []);

  const setMode = useCallback((mode: ThemeMode) => {
    setState((prev) => ({ ...prev, mode }));
  }, []);

  const setRadius = useCallback((radius: ThemeState["radius"]) => {
    setState((prev) => ({ ...prev, radius }));
  }, []);

  const setCustomToken = useCallback((key: keyof ThemeTokens, value: string) => {
    setState((prev) => ({
      ...prev,
      presetId: "custom",
      custom: deriveCustomTokens({ ...prev.custom, [key]: value }),
    }));
  }, []);

  const resetCustom = useCallback(() => {
    setState((prev) => ({ ...prev, custom: { ...DEFAULT_CUSTOM_TOKENS } }));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      state,
      resolvedMode: resolveMode(state.mode),
      tokens: resolveTokens(state),
      presets: THEME_PRESETS,
      presetOrder: PRESET_ORDER,
      setPreset,
      setMode,
      setRadius,
      setCustomToken,
      resetCustom,
      isModalOpen,
      openModal: () => setModalOpen(true),
      closeModal: () => setModalOpen(false),
    }),
    [state, isModalOpen, setPreset, setMode, setRadius, setCustomToken, resetCustom],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
