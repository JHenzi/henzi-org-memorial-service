import { z } from "zod";
import { ALL_TEMPLATE_IDS, COLOR_PALETTE_OPTIONS, MOTIF_OPTIONS, TEMPLATE_OPTIONS } from "@/lib/constants";

const templateIds = ALL_TEMPLATE_IDS;
const colorPaletteIds = COLOR_PALETTE_OPTIONS.map((option) => option.id);
const motifOptionIds = MOTIF_OPTIONS.map((option) => option.id);

export const cropSchema = z.object({
  x: z.number(),
  y: z.number(),
  width: z.number().positive(),
  height: z.number().positive(),
  rotate: z.number().optional(),
  scaleX: z.number().optional(),
  scaleY: z.number().optional()
});

export const submissionSchema = z.object({
  childName: z.string().min(2).max(120),
  displayName: z.string().max(120).optional().or(z.literal("")),
  shortRemembrance: z.string().max(180).optional().or(z.literal("")),
  birthDate: z.string().min(1),
  deathDate: z.string().min(1),
  obituaryBody: z.string().min(30).max(6000),
  familyMessage: z.string().max(2000).optional().or(z.literal("")),
  favoriteThings: z.string().max(1000).optional().or(z.literal("")),
  serviceDetails: z.string().max(1500).optional().or(z.literal("")),
  serviceOneTitle: z.string().max(120).optional().or(z.literal("")),
  serviceOneDate: z.string().max(120).optional().or(z.literal("")),
  serviceOneLocation: z.string().max(180).optional().or(z.literal("")),
  serviceTwoTitle: z.string().max(120).optional().or(z.literal("")),
  serviceTwoDate: z.string().max(120).optional().or(z.literal("")),
  serviceTwoLocation: z.string().max(180).optional().or(z.literal("")),
  charityInstructions: z.string().max(1000).optional().or(z.literal("")),
  submitterName: z.string().min(2).max(120),
  submitterEmail: z.string().email().max(160),
  submitterPhone: z.string().max(40).optional().or(z.literal("")),
  templateId: z.enum(templateIds as unknown as [string, ...string[]]),
  colorPaletteId: z.enum(colorPaletteIds as [string, ...string[]]).optional().or(z.literal("")),
  motifStyleId: z.enum(motifOptionIds as [string, ...string[]]).optional().or(z.literal("")),
  crop: cropSchema.optional().nullable(),
  turnstileToken: z.string().min(1),
  uploadedAssetId: z.string().uuid().optional().or(z.literal(""))
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});
