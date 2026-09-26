import { DEFAULT_CUSTOM_TOKENS, DEFAULT_PRESET_ID, THEME_PRESETS } from "./theme.presets";
import {
  THEME_STORAGE_KEY,
  type PresetId,
  type ResolvedMode,
  type ThemeMode,
  type ThemeState,
  type ThemeTokens,
} from "./theme.types";

const TOKEN_TO_CSS_VAR: Record<keyof ThemeTokens, string> = {
  background: "--color-background",
  backgroundElevated: "--color-background-elevated",
  foreground: "--color-foreground",
  muted: "--color-muted",
  surface: "--color-surface",
  border: "--color-border",
  accent: "--color-accent",
  accentForeground: "--color-accent-foreground",
  selection: "--color-selection",
  glow: "--color-glow",
};

export const RADIUS_SCALES: Record<ThemeState["radius"], { sm: string; md: string; lg: string }> = {
  sharp: { sm: "0px", md: "0px", lg: "2px" },
  soft: { sm: "4px", md: "8px", lg: "16px" },
  rounded: { sm: "8px", md: "16px", lg: "28px" },
};

export function getDefaultThemeState(): ThemeState {
  return {
    presetId: DEFAULT_PRESET_ID,
    mode: "system",
    radius: "soft",
    custom: { ...DEFAULT_CUSTOM_TOKENS },
  };
}

export function resolveSystemMode(): ResolvedMode {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function resolveMode(mode: ThemeMode): ResolvedMode {
  if (mode === "system") return resolveSystemMode();
  return mode;
}

export function resolveTokens(state: ThemeState): ThemeTokens {
  if (state.presetId === "custom") return state.custom;
  const preset = THEME_PRESETS[state.presetId];
  const mode = resolveMode(state.mode);
  return preset[mode];
}

export function isValidThemeState(value: unknown): value is ThemeState {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<ThemeState>;
  return typeof v.presetId === "string" && typeof v.mode === "string" && typeof v.custom === "object";
}

export function loadThemeState(): ThemeState {
  const fallback = getDefaultThemeState();
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!isValidThemeState(parsed)) return fallback;
    return {
      ...fallback,
      ...parsed,
      custom: { ...fallback.custom, ...parsed.custom },
    };
  } catch {
    return fallback;
  }
}

export function saveThemeState(state: ThemeState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be unavailable (private browsing, quota) — fail silently.
  }
}

export function applyThemeToDom(state: ThemeState) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const resolvedMode = resolveMode(state.mode);
  const tokens = resolveTokens(state);
  const radii = RADIUS_SCALES[state.radius];

  root.setAttribute("data-preset", state.presetId);
  root.setAttribute("data-mode", resolvedMode);

  (Object.keys(tokens) as (keyof ThemeTokens)[]).forEach((key) => {
    root.style.setProperty(TOKEN_TO_CSS_VAR[key], tokens[key]);
  });

  root.style.setProperty("--radius-sm", radii.sm);
  root.style.setProperty("--radius-md", radii.md);
  root.style.setProperty("--radius-lg", radii.lg);
}

export function isPresetId(value: string): value is PresetId {
  return value in THEME_PRESETS || value === "custom";
}

/** Simple relative-luminance check to pick a readable color atop an accent. */
export function getReadableTextColor(hex: string): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#0a0a09";
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.55 ? "#0a0a09" : "#ffffff";
}

/**
 * The custom preset only exposes the six primary fields to the editor UI
 * (background, foreground, muted, surface, border, accent). Everything else
 * — elevated background, selection, glow, accent-on text — is derived so the
 * theme stays coherent without overwhelming the user with controls.
 */
export function deriveCustomTokens(base: ThemeTokens): ThemeTokens {
  return {
    ...base,
    backgroundElevated: `color-mix(in srgb, ${base.background} 94%, ${base.foreground} 6%)`,
    selection: `color-mix(in srgb, ${base.accent} 18%, transparent)`,
    glow: `color-mix(in srgb, ${base.accent} 32%, transparent)`,
    accentForeground: getReadableTextColor(base.accent),
  };
}

/**
 * Inline script injected before hydration to eliminate theme flash.
 * It only sets attributes/inline vars from localStorage — the actual
 * preset color values live in CSS, so this stays tiny and safe.
 */
export const THEME_BOOTSTRAP_SCRIPT = `
(function() {
  try {
    var STORAGE_KEY = ${JSON.stringify(THEME_STORAGE_KEY)};
    var raw = localStorage.getItem(STORAGE_KEY);
    var state = raw ? JSON.parse(raw) : null;
    var preset = (state && state.presetId) || ${JSON.stringify(DEFAULT_PRESET_ID)};
    var mode = (state && state.mode) || "system";
    var radius = (state && state.radius) || "soft";
    var resolvedMode = mode;
    if (mode === "system") {
      resolvedMode = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    var root = document.documentElement;
    root.setAttribute("data-preset", preset);
    root.setAttribute("data-mode", resolvedMode);
    var radii = { sharp: ["0px","0px","2px"], soft: ["4px","8px","16px"], rounded: ["8px","16px","28px"] }[radius] || ["4px","8px","16px"];
    root.style.setProperty("--radius-sm", radii[0]);
    root.style.setProperty("--radius-md", radii[1]);
    root.style.setProperty("--radius-lg", radii[2]);
    if (preset === "custom" && state && state.custom) {
      var map = {
        background: "--color-background",
        backgroundElevated: "--color-background-elevated",
        foreground: "--color-foreground",
        muted: "--color-muted",
        surface: "--color-surface",
        border: "--color-border",
        accent: "--color-accent",
        accentForeground: "--color-accent-foreground",
        selection: "--color-selection",
        glow: "--color-glow"
      };
      Object.keys(map).forEach(function (key) {
        if (state.custom[key]) root.style.setProperty(map[key], state.custom[key]);
      });
    }
  } catch (e) {}
})();
`;
