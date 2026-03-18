export const TEMPLATE_OPTIONS = [
  {
    id: "ethereal-soft",
    name: "Ethereal & Soft",
    summary: "Soft, luminous, and spacious with a gentle portrait focus."
  },
  {
    id: "classic-timeless",
    name: "Classic & Timeless",
    summary: "Formal, restrained, and elegant with a stronger memorial tone."
  },
  {
    id: "whimsical-bright",
    name: "Whimsical & Bright",
    summary: "Playful and expressive with brighter accents and a gentler child-centered feel."
  },
  {
    id: "nature-inspired",
    name: "Nature-Inspired",
    summary: "Grounded and calm with natural structure and quiet service cards."
  }
] as const;

export const LEGACY_TEMPLATE_IDS = [
  "quiet-classic",
  "gentle-garden",
  "cloudline-minimal",
  "starlight-remembrance",
  "linen-keepsake",
  "storybook-collage",
  "moonlit-lullaby",
  "little-sunbeam",
  "tiny-blossom",
  "storybook-sky"
] as const;

export const ALL_TEMPLATE_IDS = [
  ...TEMPLATE_OPTIONS.map((option) => option.id),
  ...LEGACY_TEMPLATE_IDS
] as const;

export const COLOR_PALETTE_OPTIONS = [
  {
    id: "template-default",
    name: "Template Default",
    summary: "Use the original colors designed for the selected memorial template.",
    swatch: "#b98f5e"
  },
  {
    id: "blush-pink",
    name: "Blush Pink",
    summary: "Soft rose and blush tones for a warmer floral keepsake feeling.",
    swatch: "#d98ca8"
  },
  {
    id: "baby-blue",
    name: "Baby Blue",
    summary: "Powdered blue tones with a calm nursery-style softness.",
    swatch: "#7fa9d6"
  },
  {
    id: "lavender",
    name: "Lavender",
    summary: "Gentle violet tones for a softer, dreamy memorial palette.",
    swatch: "#9d8fd7"
  },
  {
    id: "sage",
    name: "Sage",
    summary: "Muted green tones that feel grounded and natural.",
    swatch: "#8eae88"
  },
  {
    id: "sunbeam",
    name: "Sunbeam",
    summary: "Warm golden tones that feel hopeful, bright, and celebratory.",
    swatch: "#e1b95a"
  },
  {
    id: "midnight",
    name: "Midnight",
    summary: "Deeper cool blue accents for families who prefer a darker memorial mood.",
    swatch: "#5d7bd6"
  }
] as const;

export const MOTIF_OPTIONS = [
  {
    id: "template-default",
    name: "Template",
    summary: "Use the symbol style that belongs to the selected memorial template."
  },
  {
    id: "none",
    name: "None",
    summary: "Remove decorative symbols and keep the memorial extra quiet."
  },
  {
    id: "candles",
    name: "Candles",
    summary: "Use candle symbols for a more traditional memorial touch."
  },
  {
    id: "butterflies",
    name: "Butterflies",
    summary: "Use butterfly symbols for a softer keepsake feeling."
  },
  {
    id: "hearts",
    name: "Hearts",
    summary: "Use heart symbols for a simple, affectionate tribute."
  },
  {
    id: "stars",
    name: "Stars",
    summary: "Use stars for a gentle celestial memorial symbol."
  },
  {
    id: "botanical",
    name: "Leaves",
    summary: "Use botanical linework for a natural memorial accent."
  }
] as const;

export const WRITING_PROMPTS = [
  "What made their smile unforgettable?",
  "What nickname did family members lovingly use?",
  "What brought them the most comfort or joy?",
  "What would you want someone to remember first about them?",
  "What small habit or favorite activity still makes you smile?"
] as const;

export const SUBMISSION_STATUSES = [
  "submitted",
  "approved",
  "rejected",
  "published",
  "unpublished"
] as const;

export const PUBLICATION_TARGET_TYPES = ["primary", "backup_pages"] as const;
export const PUBLICATION_TARGET_STATUSES = ["pending", "published", "failed", "unpublished"] as const;
export const EXPORT_STATUSES = ["pending", "generated", "failed"] as const;

export type TemplateOptionId = (typeof TEMPLATE_OPTIONS)[number]["id"];
export type LegacyTemplateId = (typeof LEGACY_TEMPLATE_IDS)[number];
export type TemplateId = (typeof ALL_TEMPLATE_IDS)[number];
export type ColorPaletteId = (typeof COLOR_PALETTE_OPTIONS)[number]["id"];
export type MotifOptionId = (typeof MOTIF_OPTIONS)[number]["id"];
export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];
export type PublicationTargetType = (typeof PUBLICATION_TARGET_TYPES)[number];
export type PublicationTargetStatus = (typeof PUBLICATION_TARGET_STATUSES)[number];
export type ExportStatus = (typeof EXPORT_STATUSES)[number];
