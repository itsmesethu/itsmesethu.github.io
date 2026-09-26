export type ThemeMode = "light" | "dark" | "system";

export type ResolvedMode = "light" | "dark";

export type PresetId =
  | "obsidian"
  | "midnight"
  | "graphite"
  | "editorial"
  | "aurora"
  | "custom";

/**
 * The full set of design tokens that define a theme's color identity.
 * These map 1:1 to CSS custom properties consumed across the app.
 */
export interface ThemeTokens {
  background: string;
  backgroundElevated: string;
  foreground: string;
  muted: string;
  surface: string;
  border: string;
  accent: string;
  accentForeground: string;
  selection: string;
  glow: string;
}

export interface PresetDefinition {
  id: PresetId;
  label: string;
  description: string;
  light: ThemeTokens;
  dark: ThemeTokens;
}

export interface ThemeState {
  presetId: PresetId;
  mode: ThemeMode;
  radius: "sharp" | "soft" | "rounded";
  custom: ThemeTokens;
}

export const THEME_STORAGE_KEY = "portfolio-theme-v1";
