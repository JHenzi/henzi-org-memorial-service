export const TEMPLATE_OPTIONS = [
  {
    id: "quiet-classic",
    name: "Quiet Classic",
    summary: "Timeless and calm with an elegant serif title and soft ivory framing."
  },
  {
    id: "gentle-garden",
    name: "Gentle Garden",
    summary: "Tender floral notes with warm cream, blush, and sage accents."
  },
  {
    id: "cloudline-minimal",
    name: "Cloudline Minimal",
    summary: "Clean, modern, and quiet with generous whitespace."
  },
  {
    id: "starlight-remembrance",
    name: "Starlight Remembrance",
    summary: "Soft blue evening tones with a subtle symbolic sky motif."
  },
  {
    id: "linen-keepsake",
    name: "Linen Keepsake",
    summary: "A tactile paper-card feel with bookish typography and gentle framing."
  },
  {
    id: "storybook-collage",
    name: "Storybook Collage",
    summary: "A memory-led layout with layered photos and a more personal keepsake rhythm."
  },
  {
    id: "ethereal-soft",
    name: "Ethereal Soft",
    summary: "A clean, luminous memorial with a soft portrait focus and elegant quote treatment."
  },
  {
    id: "classic-timeless",
    name: "Classic Timeless",
    summary: "A darker, more formal memorial style with restrained typography and service rails."
  },
  {
    id: "whimsical-bright",
    name: "Whimsical Bright",
    summary: "A more expressive keepsake with brighter accent colors and a celebratory service panel."
  },
  {
    id: "nature-inspired",
    name: "Nature Inspired",
    summary: "A grounded, calm memorial with layered imagery and nature-toned service cards."
  },
  {
    id: "moonlit-lullaby",
    name: "Moonlit Lullaby",
    summary: "A darker, baby-centered night-sky memorial with moon and cloud motifs."
  },
  {
    id: "little-sunbeam",
    name: "Little Sunbeam",
    summary: "A brighter playful keepsake with uplifting shapes, softer motion, and celebratory warmth."
  },
  {
    id: "tiny-blossom",
    name: "Tiny Blossom",
    summary: "A delicate floral-baby template with rounded forms and keepsake softness."
  },
  {
    id: "storybook-sky",
    name: "Storybook Sky",
    summary: "A childlike collage memorial with clouds, stars, and a more illustrated keepsake mood."
  }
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

export type TemplateId = (typeof TEMPLATE_OPTIONS)[number]["id"];
export type ColorPaletteId = (typeof COLOR_PALETTE_OPTIONS)[number]["id"];
export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];
export type PublicationTargetType = (typeof PUBLICATION_TARGET_TYPES)[number];
export type PublicationTargetStatus = (typeof PUBLICATION_TARGET_STATUSES)[number];
export type ExportStatus = (typeof EXPORT_STATUSES)[number];
