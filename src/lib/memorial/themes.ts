import type { TemplateId } from "@/lib/constants";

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
  displayFont: string;
  bodyFont: string;
  heroLayout: "split" | "centered" | "story";
  sectionStyle: "plain" | "cards" | "tinted";
  frameStyle: "single" | "double" | "shadowed";
  serviceLayout: "grid" | "rails" | "stack";
  quoteStyle: "hero" | "banner" | "quiet";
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
    displayFont: "\"Cormorant Garamond\", serif",
    bodyFont: "\"Source Sans 3\", sans-serif",
    heroLayout: "split",
    sectionStyle: "plain",
    frameStyle: "double",
    serviceLayout: "grid",
    quoteStyle: "quiet"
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
    displayFont: "\"Fraunces\", serif",
    bodyFont: "\"Atkinson Hyperlegible\", sans-serif",
    heroLayout: "split",
    sectionStyle: "tinted",
    frameStyle: "single",
    serviceLayout: "grid",
    quoteStyle: "hero"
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
    displayFont: "\"Newsreader\", serif",
    bodyFont: "\"Source Sans 3\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "plain",
    frameStyle: "single",
    serviceLayout: "grid",
    quoteStyle: "quiet"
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
    displayFont: "\"Lora\", serif",
    bodyFont: "\"Nunito Sans\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "tinted",
    frameStyle: "shadowed",
    serviceLayout: "grid",
    quoteStyle: "hero"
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
    displayFont: "\"Libre Baskerville\", serif",
    bodyFont: "\"Work Sans\", sans-serif",
    heroLayout: "split",
    sectionStyle: "cards",
    frameStyle: "double",
    serviceLayout: "grid",
    quoteStyle: "quiet"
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
    displayFont: "\"Fraunces\", serif",
    bodyFont: "\"Source Sans 3\", sans-serif",
    heroLayout: "story",
    sectionStyle: "cards",
    frameStyle: "shadowed",
    serviceLayout: "stack",
    quoteStyle: "banner"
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
    displayFont: "\"Playfair Display\", serif",
    bodyFont: "\"Inter\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "plain",
    frameStyle: "shadowed",
    serviceLayout: "grid",
    quoteStyle: "hero"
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
    displayFont: "\"Playfair Display\", serif",
    bodyFont: "\"Inter\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "plain",
    frameStyle: "double",
    serviceLayout: "rails",
    quoteStyle: "quiet"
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
    displayFont: "\"Fraunces\", serif",
    bodyFont: "\"Inter\", sans-serif",
    heroLayout: "centered",
    sectionStyle: "cards",
    frameStyle: "shadowed",
    serviceLayout: "stack",
    quoteStyle: "banner"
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
    displayFont: "\"Cormorant Garamond\", serif",
    bodyFont: "\"Inter\", sans-serif",
    heroLayout: "story",
    sectionStyle: "cards",
    frameStyle: "shadowed",
    serviceLayout: "grid",
    quoteStyle: "hero"
  }
};

export function getMemorialTheme(templateId: TemplateId) {
  return MEMORIAL_THEMES[templateId];
}
