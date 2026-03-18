import type { ColorPaletteId, TemplateId } from "@/lib/constants";

export type MemorialTheme = {
  id: TemplateId;
  name: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  mutedText: string;
  accent: string;
  accentSoft: string;
  line: string;
  heroShape: "rounded" | "oval" | "soft-square";
  motif: string;
  motifStyle:
    | "none"
    | "botanical"
    | "stars"
    | "clouds"
    | "moon"
    | "kites"
    | "petals"
    | "hearts"
    | "ribbons";
  displayFont: string;
  bodyFont: string;
  heroLayout: "split" | "centered" | "story";
  sectionStyle: "plain" | "cards" | "tinted";
  frameStyle: "single" | "double" | "shadowed";
  serviceLayout: "grid" | "rails" | "stack";
  quoteStyle: "hero" | "banner" | "quiet";
  appearance: "light" | "dark";
};

type PaletteConfig = {
  id: ColorPaletteId;
  name: string;
  accent: string;
  accentSoftLight: string;
  accentSoftDark: string;
  bgTintLight: string;
  bgTintDark: string;
  lineLight: string;
  lineDark: string;
};

const PALETTES: Record<ColorPaletteId, PaletteConfig> = {
  "template-default": {
    id: "template-default",
    name: "Template Default",
    accent: "",
    accentSoftLight: "",
    accentSoftDark: "",
    bgTintLight: "",
    bgTintDark: "",
    lineLight: "",
    lineDark: ""
  },
  "blush-pink": {
    id: "blush-pink",
    name: "Blush Pink",
    accent: "#d98ca8",
    accentSoftLight: "#f8dbe5",
    accentSoftDark: "#432738",
    bgTintLight: "#fff6f8",
    bgTintDark: "#171017",
    lineLight: "#ecd0da",
    lineDark: "#523247"
  },
  "baby-blue": {
    id: "baby-blue",
    name: "Baby Blue",
    accent: "#7fa9d6",
    accentSoftLight: "#deebf8",
    accentSoftDark: "#213247",
    bgTintLight: "#f5faff",
    bgTintDark: "#0f1723",
    lineLight: "#d2dfec",
    lineDark: "#33465e"
  },
  lavender: {
    id: "lavender",
    name: "Lavender",
    accent: "#9d8fd7",
    accentSoftLight: "#e9e3fb",
    accentSoftDark: "#31284b",
    bgTintLight: "#faf8ff",
    bgTintDark: "#14121d",
    lineLight: "#ddd8ef",
    lineDark: "#463b61"
  },
  sage: {
    id: "sage",
    name: "Sage",
    accent: "#8eae88",
    accentSoftLight: "#e3eddc",
    accentSoftDark: "#22342a",
    bgTintLight: "#f7fbf5",
    bgTintDark: "#101913",
    lineLight: "#d4e1d1",
    lineDark: "#33493a"
  },
  sunbeam: {
    id: "sunbeam",
    name: "Sunbeam",
    accent: "#e1b95a",
    accentSoftLight: "#f8ecc5",
    accentSoftDark: "#463818",
    bgTintLight: "#fffaf0",
    bgTintDark: "#19140d",
    lineLight: "#e9ddb9",
    lineDark: "#5b4b24"
  },
  midnight: {
    id: "midnight",
    name: "Midnight",
    accent: "#5d7bd6",
    accentSoftLight: "#dee6ff",
    accentSoftDark: "#222e58",
    bgTintLight: "#f5f7ff",
    bgTintDark: "#0c1020",
    lineLight: "#d0d8f1",
    lineDark: "#394777"
  }
};

export const MEMORIAL_THEMES: Record<TemplateId, MemorialTheme> = {
  "quiet-classic": {
    id: "quiet-classic",
    name: "Quiet Classic",
    background: "#f7f1ea",
    surface: "#fffaf4",
    surfaceAlt: "#f5ede3",
    text: "#403831",
    mutedText: "#706657",
    accent: "#b98f5e",
    accentSoft: "#efe2d0",
    line: "#e3d5c0",
    heroShape: "soft-square",
    motif: "Timeless paper edge framing",
    motifStyle: "ribbons",
    displayFont: "\"Cormorant Garamond\", serif",
    bodyFont: "\"Source Sans 3\", sans-serif",
    heroLayout: "split",
    sectionStyle: "plain",
    frameStyle: "double",
    serviceLayout: "grid",
    quoteStyle: "quiet",
    appearance: "light"
  },
  "gentle-garden": {
    id: "gentle-garden",
    name: "Gentle Garden",
    background: "#f8f5ef",
    surface: "#fffdf8",
    surfaceAlt: "#f1f3ea",
    text: "#3a433b",
    mutedText: "#677266",
    accent: "#9aa67c",
    accentSoft: "#e5ecd9",
    line: "#d9e0cf",
    heroShape: "rounded",
    motif: "Soft botanical corner linework",
    motifStyle: "botanical",
    displayFont: "\"Fraunces\", serif",
    bodyFont: "\"Atkinson Hyperlegible\", sans-serif",
    heroLayout: "split",
    sectionStyle: "tinted",
    frameStyle: "single",
    serviceLayout: "grid",
    quoteStyle: "hero",
    appearance: "light"
  },
  "cloudline-minimal": {
    id: "cloudline-minimal",
    name: "Cloudline Minimal",
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceAlt: "#f3f7fb",
    text: "#243244",
    mutedText: "#5f7081",
    accent: "#8aa4bd",
    accentSoft: "#e9f0f6",
    line: "#d8e1ea",
    heroShape: "soft-square",
    motif: "Minimal cloud-line separators",
    motifStyle: "clouds",
    displayFont: "\"Newsreader\", serif",
    bodyFont: "\"Source Sans 3\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "plain",
    frameStyle: "single",
    serviceLayout: "grid",
    quoteStyle: "quiet",
    appearance: "light"
  },
  "starlight-remembrance": {
    id: "starlight-remembrance",
    name: "Starlight Remembrance",
    background: "#eff3f9",
    surface: "#f9fbff",
    surfaceAlt: "#edf2fb",
    text: "#2f3e57",
    mutedText: "#62718a",
    accent: "#c9a769",
    accentSoft: "#ece3d2",
    line: "#d8e2f0",
    heroShape: "oval",
    motif: "Subtle starlight constellation texture",
    motifStyle: "stars",
    displayFont: "\"Lora\", serif",
    bodyFont: "\"Nunito Sans\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "tinted",
    frameStyle: "shadowed",
    serviceLayout: "grid",
    quoteStyle: "hero",
    appearance: "light"
  },
  "linen-keepsake": {
    id: "linen-keepsake",
    name: "Linen Keepsake",
    background: "#f3eee5",
    surface: "#fcf8f1",
    surfaceAlt: "#efe7db",
    text: "#463d33",
    mutedText: "#75695b",
    accent: "#8b9aad",
    accentSoft: "#dde5ee",
    line: "#ddd1bf",
    heroShape: "soft-square",
    motif: "Linen paper texture and keepsake card layering",
    motifStyle: "ribbons",
    displayFont: "\"Libre Baskerville\", serif",
    bodyFont: "\"Work Sans\", sans-serif",
    heroLayout: "split",
    sectionStyle: "cards",
    frameStyle: "double",
    serviceLayout: "grid",
    quoteStyle: "quiet",
    appearance: "light"
  },
  "storybook-collage": {
    id: "storybook-collage",
    name: "Storybook Collage",
    background: "#f7f2eb",
    surface: "#fffaf6",
    surfaceAlt: "#f1ebe3",
    text: "#3d372f",
    mutedText: "#6d6257",
    accent: "#9db39c",
    accentSoft: "#e6efe4",
    line: "#e0d4c8",
    heroShape: "rounded",
    motif: "Layered memory cards with a structured collage feel",
    motifStyle: "clouds",
    displayFont: "\"Fraunces\", serif",
    bodyFont: "\"Source Sans 3\", sans-serif",
    heroLayout: "story",
    sectionStyle: "cards",
    frameStyle: "shadowed",
    serviceLayout: "stack",
    quoteStyle: "banner",
    appearance: "light"
  },
  "ethereal-soft": {
    id: "ethereal-soft",
    name: "Ethereal Soft",
    background: "#fcfaf7",
    surface: "#ffffff",
    surfaceAlt: "#f7f3ee",
    text: "#223044",
    mutedText: "#6a7789",
    accent: "#7fa9d6",
    accentSoft: "#e8f0fb",
    line: "#dde6ef",
    heroShape: "oval",
    motif: "Soft halo portrait with luminous spacing",
    motifStyle: "clouds",
    displayFont: "\"Playfair Display\", serif",
    bodyFont: "\"Inter\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "plain",
    frameStyle: "shadowed",
    serviceLayout: "grid",
    quoteStyle: "hero",
    appearance: "light"
  },
  "classic-timeless": {
    id: "classic-timeless",
    name: "Classic Timeless",
    background: "#161616",
    surface: "#1c1c1f",
    surfaceAlt: "#25252a",
    text: "#edf2f7",
    mutedText: "#9ba6b5",
    accent: "#4ca3ff",
    accentSoft: "#1d2b3d",
    line: "#2e3744",
    heroShape: "soft-square",
    motif: "Formal monochrome memorial styling",
    motifStyle: "ribbons",
    displayFont: "\"Playfair Display\", serif",
    bodyFont: "\"Inter\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "plain",
    frameStyle: "double",
    serviceLayout: "rails",
    quoteStyle: "quiet",
    appearance: "dark"
  },
  "whimsical-bright": {
    id: "whimsical-bright",
    name: "Whimsical Bright",
    background: "#111827",
    surface: "#172033",
    surfaceAlt: "#1e2a42",
    text: "#f8fafc",
    mutedText: "#c7d2e3",
    accent: "#f6c84c",
    accentSoft: "#2c3652",
    line: "#32405c",
    heroShape: "rounded",
    motif: "Playful celestial accents with a keepsake side panel",
    motifStyle: "stars",
    displayFont: "\"Fraunces\", serif",
    bodyFont: "\"Inter\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "cards",
    frameStyle: "shadowed",
    serviceLayout: "stack",
    quoteStyle: "banner",
    appearance: "dark"
  },
  "nature-inspired": {
    id: "nature-inspired",
    name: "Nature Inspired",
    background: "#102031",
    surface: "#17283d",
    surfaceAlt: "#203548",
    text: "#edf4ef",
    mutedText: "#b6c1b7",
    accent: "#7fbc88",
    accentSoft: "#253844",
    line: "#314854",
    heroShape: "oval",
    motif: "Layered imagery with calm natural structure",
    motifStyle: "botanical",
    displayFont: "\"Cormorant Garamond\", serif",
    bodyFont: "\"Inter\", sans-serif",
    heroLayout: "story",
    sectionStyle: "cards",
    frameStyle: "shadowed",
    serviceLayout: "grid",
    quoteStyle: "hero",
    appearance: "dark"
  },
  "moonlit-lullaby": {
    id: "moonlit-lullaby",
    name: "Moonlit Lullaby",
    background: "#101728",
    surface: "#182136",
    surfaceAlt: "#212d44",
    text: "#f5f8ff",
    mutedText: "#c3ccde",
    accent: "#90a8f6",
    accentSoft: "#263253",
    line: "#33415f",
    heroShape: "oval",
    motif: "Moon-and-cloud nursery night sky",
    motifStyle: "moon",
    displayFont: "\"Cormorant Garamond\", serif",
    bodyFont: "\"Nunito Sans\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "tinted",
    frameStyle: "shadowed",
    serviceLayout: "grid",
    quoteStyle: "hero",
    appearance: "dark"
  },
  "little-sunbeam": {
    id: "little-sunbeam",
    name: "Little Sunbeam",
    background: "#fff7ea",
    surface: "#fffdf8",
    surfaceAlt: "#fff1cf",
    text: "#4a3923",
    mutedText: "#80654b",
    accent: "#e6ae41",
    accentSoft: "#fde8b5",
    line: "#efd9a8",
    heroShape: "rounded",
    motif: "Playful ribbons and bright keepsake details",
    motifStyle: "kites",
    displayFont: "\"Fraunces\", serif",
    bodyFont: "\"Nunito Sans\", sans-serif",
    heroLayout: "split",
    sectionStyle: "cards",
    frameStyle: "single",
    serviceLayout: "stack",
    quoteStyle: "banner",
    appearance: "light"
  },
  "tiny-blossom": {
    id: "tiny-blossom",
    name: "Tiny Blossom",
    background: "#fff7f7",
    surface: "#fffdfc",
    surfaceAlt: "#fdecef",
    text: "#503642",
    mutedText: "#8a6774",
    accent: "#d996b2",
    accentSoft: "#fbe0ea",
    line: "#efd0da",
    heroShape: "oval",
    motif: "Baby keepsake florals and petal framing",
    motifStyle: "petals",
    displayFont: "\"Playfair Display\", serif",
    bodyFont: "\"Inter\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "tinted",
    frameStyle: "shadowed",
    serviceLayout: "grid",
    quoteStyle: "hero",
    appearance: "light"
  },
  "storybook-sky": {
    id: "storybook-sky",
    name: "Storybook Sky",
    background: "#f3f8ff",
    surface: "#fbfdff",
    surfaceAlt: "#e8f1ff",
    text: "#2b3b54",
    mutedText: "#647592",
    accent: "#7fb6ff",
    accentSoft: "#dfeefe",
    line: "#d3e1f1",
    heroShape: "rounded",
    motif: "Illustrated cloud, star, and heart keepsake framing",
    motifStyle: "hearts",
    displayFont: "\"Fraunces\", serif",
    bodyFont: "\"Source Sans 3\", sans-serif",
    heroLayout: "story",
    sectionStyle: "cards",
    frameStyle: "shadowed",
    serviceLayout: "stack",
    quoteStyle: "banner",
    appearance: "light"
  }
};

export function getMemorialTheme(templateId: TemplateId) {
  return MEMORIAL_THEMES[templateId];
}

export function resolveMemorialTheme(templateId: TemplateId, colorPaletteId?: ColorPaletteId | null): MemorialTheme {
  const theme = getMemorialTheme(templateId);

  if (!colorPaletteId || colorPaletteId === "template-default") {
    return theme;
  }

  const palette = PALETTES[colorPaletteId];
  if (!palette) {
    return theme;
  }

  const isDark = theme.appearance === "dark";

  return {
    ...theme,
    accent: palette.accent,
    accentSoft: isDark ? palette.accentSoftDark : palette.accentSoftLight,
    line: isDark ? palette.lineDark : palette.lineLight,
    background: isDark ? palette.bgTintDark : palette.bgTintLight
  };
}
