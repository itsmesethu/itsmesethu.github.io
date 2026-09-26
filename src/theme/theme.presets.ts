import type { PresetDefinition, PresetId, ThemeTokens } from "./theme.types";

/**
 * Five art-directed theme identities, each with a considered light and
 * dark variant sharing the same accent family. Colors are intentionally
 * restrained — one accent, near-black/near-white bases, muted supporting
 * tones — rather than arbitrary palettes.
 */
export const THEME_PRESETS: Record<Exclude<PresetId, "custom">, PresetDefinition> = {
  obsidian: {
    id: "obsidian",
    label: "Obsidian",
    description: "Near-black warmth with a muted copper accent.",
    dark: {
      background: "#0a0a09",
      backgroundElevated: "#111110",
      foreground: "#f3f1ec",
      muted: "#8c887f",
      surface: "#161513",
      border: "#2a2824",
      accent: "#c98a54",
      accentForeground: "#0a0a09",
      selection: "rgba(201, 138, 84, 0.25)",
      glow: "rgba(201, 138, 84, 0.35)",
    },
    light: {
      background: "#f7f4ee",
      backgroundElevated: "#fbf9f5",
      foreground: "#211f1b",
      muted: "#6e6a62",
      surface: "#efebe2",
      border: "#ddd7ca",
      accent: "#a35f2f",
      accentForeground: "#fbf9f5",
      selection: "rgba(163, 95, 47, 0.16)",
      glow: "rgba(163, 95, 47, 0.24)",
    },
  },
  midnight: {
    id: "midnight",
    label: "Midnight",
    description: "Deep navy-black with a sophisticated electric-blue accent.",
    dark: {
      background: "#05070c",
      backgroundElevated: "#0b0f17",
      foreground: "#eef2f8",
      muted: "#7c879c",
      surface: "#0f131c",
      border: "#1e2530",
      accent: "#4c8dff",
      accentForeground: "#05070c",
      selection: "rgba(76, 141, 255, 0.22)",
      glow: "rgba(76, 141, 255, 0.35)",
    },
    light: {
      background: "#f5f7fb",
      backgroundElevated: "#ffffff",
      foreground: "#0b1420",
      muted: "#5b6472",
      surface: "#eaeef5",
      border: "#d9dfea",
      accent: "#2a63d6",
      accentForeground: "#f5f7fb",
      selection: "rgba(42, 99, 214, 0.14)",
      glow: "rgba(42, 99, 214, 0.2)",
    },
  },
  graphite: {
    id: "graphite",
    label: "Graphite",
    description: "Neutral graphite and silver with an understated lime accent.",
    dark: {
      background: "#0c0d0d",
      backgroundElevated: "#131414",
      foreground: "#edefee",
      muted: "#868b89",
      surface: "#171919",
      border: "#262929",
      accent: "#8fe28a",
      accentForeground: "#0c0d0d",
      selection: "rgba(143, 226, 138, 0.18)",
      glow: "rgba(143, 226, 138, 0.28)",
    },
    light: {
      background: "#f3f4f3",
      backgroundElevated: "#fafbfa",
      foreground: "#191b1b",
      muted: "#636866",
      surface: "#e8eae9",
      border: "#d6d9d7",
      accent: "#357544",
      accentForeground: "#fafbfa",
      selection: "rgba(53, 117, 68, 0.14)",
      glow: "rgba(53, 117, 68, 0.2)",
    },
  },
  editorial: {
    id: "editorial",
    label: "Editorial",
    description: "Charcoal and cream, magazine-like, with a muted burgundy accent.",
    dark: {
      background: "#14100e",
      backgroundElevated: "#1b1613",
      foreground: "#f1e7d8",
      muted: "#a0937e",
      surface: "#201a16",
      border: "#322920",
      accent: "#bc7082",
      accentForeground: "#1b1613",
      selection: "rgba(188, 112, 130, 0.2)",
      glow: "rgba(188, 112, 130, 0.3)",
    },
    light: {
      background: "#f7efde",
      backgroundElevated: "#fcf7ec",
      foreground: "#241c15",
      muted: "#706350",
      surface: "#efe4cc",
      border: "#dfd0ae",
      accent: "#8c3547",
      accentForeground: "#fcf7ec",
      selection: "rgba(140, 53, 71, 0.14)",
      glow: "rgba(140, 53, 71, 0.2)",
    },
  },
  aurora: {
    id: "aurora",
    label: "Aurora",
    description: "Deep black with subtle violet undertones and a luminous accent.",
    dark: {
      background: "#07060b",
      backgroundElevated: "#0d0b14",
      foreground: "#eceaf5",
      muted: "#8683a0",
      surface: "#110e19",
      border: "#221e30",
      accent: "#9c7cf0",
      accentForeground: "#07060b",
      selection: "rgba(156, 124, 240, 0.2)",
      glow: "rgba(156, 124, 240, 0.35)",
    },
    light: {
      background: "#fafafd",
      backgroundElevated: "#ffffff",
      foreground: "#14121e",
      muted: "#615d77",
      surface: "#efeef7",
      border: "#dedcec",
      accent: "#6c4cd1",
      accentForeground: "#fafafd",
      selection: "rgba(108, 76, 209, 0.14)",
      glow: "rgba(108, 76, 209, 0.2)",
    },
  },
};

export const PRESET_ORDER: PresetId[] = [
  "obsidian",
  "midnight",
  "graphite",
  "editorial",
  "aurora",
  "custom",
];

export const DEFAULT_PRESET_ID: PresetId = "editorial";
export const DEFAULT_MODE = "system";

export const DEFAULT_CUSTOM_TOKENS: ThemeTokens = {
  ...THEME_PRESETS.editorial.dark,
};
