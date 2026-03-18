import type { ColorPaletteId, MotifOptionId, TemplateId } from "@/lib/constants";

export type ThemeMotifStyle =
  | "none"
  | "botanical"
  | "stars"
  | "clouds"
  | "moon"
  | "kites"
  | "petals"
  | "hearts"
  | "ribbons"
  | "candles"
  | "butterflies";

export type TemplateVariant = "ethereal" | "classic" | "whimsical" | "nature";

export type MemorialTheme = {
  id: TemplateId;
  name: string;
  variant: TemplateVariant;
  appearance: "light" | "dark";
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  mutedText: string;
  accent: string;
  accentSoft: string;
  line: string;
  displayFont: string;
  bodyFont: string;
  motifStyle: ThemeMotifStyle;
};

type PaletteConfig = {
  accent: string;
  accentSoftLight: string;
  accentSoftDark: string;
  lineLight: string;
  lineDark: string;
};

const VARIANT_BY_TEMPLATE: Record<TemplateId, TemplateVariant> = {
  "ethereal-soft": "ethereal",
  "classic-timeless": "classic",
  "whimsical-bright": "whimsical",
  "nature-inspired": "nature",
  "quiet-classic": "classic",
  "gentle-garden": "nature",
  "cloudline-minimal": "ethereal",
  "starlight-remembrance": "ethereal",
  "linen-keepsake": "classic",
  "storybook-collage": "whimsical",
  "moonlit-lullaby": "ethereal",
  "little-sunbeam": "whimsical",
  "tiny-blossom": "ethereal",
  "storybook-sky": "whimsical"
};

const NAMES_BY_VARIANT: Record<TemplateVariant, string> = {
  ethereal: "Ethereal & Soft",
  classic: "Classic & Timeless",
  whimsical: "Whimsical & Bright",
  nature: "Nature-Inspired"
};

const PALETTES: Record<ColorPaletteId, PaletteConfig> = {
  "template-default": {
    accent: "",
    accentSoftLight: "",
    accentSoftDark: "",
    lineLight: "",
    lineDark: ""
  },
  "blush-pink": {
    accent: "#d98ca8",
    accentSoftLight: "#f8dbe5",
    accentSoftDark: "#3f2430",
    lineLight: "#ecd0da",
    lineDark: "#523247"
  },
  "baby-blue": {
    accent: "#7fa9d6",
    accentSoftLight: "#deebf8",
    accentSoftDark: "#1f3448",
    lineLight: "#d2dfec",
    lineDark: "#33465e"
  },
  lavender: {
    accent: "#9d8fd7",
    accentSoftLight: "#e9e3fb",
    accentSoftDark: "#2d2445",
    lineLight: "#ddd8ef",
    lineDark: "#463b61"
  },
  sage: {
    accent: "#8eae88",
    accentSoftLight: "#e3eddc",
    accentSoftDark: "#21392a",
    lineLight: "#d4e1d1",
    lineDark: "#33493a"
  },
  sunbeam: {
    accent: "#e1b95a",
    accentSoftLight: "#f8ecc5",
    accentSoftDark: "#443719",
    lineLight: "#e9ddb9",
    lineDark: "#5b4b24"
  },
  midnight: {
    accent: "#5d7bd6",
    accentSoftLight: "#dee6ff",
    accentSoftDark: "#202d59",
    lineLight: "#d0d8f1",
    lineDark: "#394777"
  }
};

const BASE_THEMES: Record<TemplateVariant, Omit<MemorialTheme, "id" | "name">> = {
  ethereal: {
    variant: "ethereal",
    appearance: "light",
    background: "#fcfaf7",
    surface: "#ffffff",
    surfaceAlt: "#f6f2ec",
    text: "#1f2a38",
    mutedText: "#6f7c8d",
    accent: "#197fe6",
    accentSoft: "#e8f0fb",
    line: "#dde6ef",
    displayFont: "\"Playfair Display\", serif",
    bodyFont: "\"Inter\", sans-serif",
    motifStyle: "clouds"
  },
  classic: {
    variant: "classic",
    appearance: "dark",
    background: "#121212",
    surface: "#18181b",
    surfaceAlt: "#222228",
    text: "#edf2f7",
    mutedText: "#99a6b8",
    accent: "#197fe6",
    accentSoft: "#162233",
    line: "#2b3641",
    displayFont: "\"Playfair Display\", serif",
    bodyFont: "\"Inter\", sans-serif",
    motifStyle: "candles"
  },
  whimsical: {
    variant: "whimsical",
    appearance: "dark",
    background: "#0f172a",
    surface: "#172033",
    surfaceAlt: "#1c2940",
    text: "#f8fafc",
    mutedText: "#c9d3e4",
    accent: "#ffd24b",
    accentSoft: "#273654",
    line: "#32405c",
    displayFont: "\"Fraunces\", serif",
    bodyFont: "\"Inter\", sans-serif",
    motifStyle: "stars"
  },
  nature: {
    variant: "nature",
    appearance: "dark",
    background: "#102031",
    surface: "#17283d",
    surfaceAlt: "#203548",
    text: "#edf4ef",
    mutedText: "#b6c1b7",
    accent: "#7fbc88",
    accentSoft: "#253844",
    line: "#314854",
    displayFont: "\"Cormorant Garamond\", serif",
    bodyFont: "\"Inter\", sans-serif",
    motifStyle: "botanical"
  }
};

export function getTemplateVariant(templateId: TemplateId): TemplateVariant {
  return VARIANT_BY_TEMPLATE[templateId] ?? "ethereal";
}

function getBaseTheme(templateId: TemplateId): MemorialTheme {
  const variant = getTemplateVariant(templateId);
  const base = BASE_THEMES[variant];

  return {
    ...base,
    id: templateId,
    name: NAMES_BY_VARIANT[variant]
  };
}

function resolveMotifStyle(theme: MemorialTheme, motifStyleId?: MotifOptionId | null): ThemeMotifStyle {
  if (!motifStyleId || motifStyleId === "template-default") {
    return theme.motifStyle;
  }

  if (motifStyleId === "none") {
    return "none";
  }

  return motifStyleId;
}

export function resolveMemorialTheme(
  templateId: TemplateId,
  colorPaletteId?: ColorPaletteId | null,
  motifStyleId?: MotifOptionId | null
): MemorialTheme {
  const theme = getBaseTheme(templateId);

  if (!colorPaletteId || colorPaletteId === "template-default") {
    return {
      ...theme,
      motifStyle: resolveMotifStyle(theme, motifStyleId)
    };
  }

  const palette = PALETTES[colorPaletteId];
  if (!palette) {
    return {
      ...theme,
      motifStyle: resolveMotifStyle(theme, motifStyleId)
    };
  }

  return {
    ...theme,
    accent: palette.accent,
    accentSoft: theme.appearance === "dark" ? palette.accentSoftDark : palette.accentSoftLight,
    line: theme.appearance === "dark" ? palette.lineDark : palette.lineLight,
    motifStyle: resolveMotifStyle(theme, motifStyleId)
  };
}

