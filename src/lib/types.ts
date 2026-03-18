import type { ColorPaletteId, MotifOptionId, TemplateId } from "@/lib/constants";

export type MemorialSnapshot = {
  publicationId: string;
  slug: string;
  templateId: TemplateId;
  colorPaletteId?: ColorPaletteId | null;
  motifStyleId?: MotifOptionId | null;
  childName: string;
  displayName?: string | null;
  shortRemembrance?: string | null;
  birthDate?: string | null;
  deathDate?: string | null;
  obituaryBody: string;
  familyMessage?: string | null;
  favoriteThings?: string | null;
  serviceDetails?: string | null;
  serviceOneTitle?: string | null;
  serviceOneDate?: string | null;
  serviceOneLocation?: string | null;
  serviceTwoTitle?: string | null;
  serviceTwoDate?: string | null;
  serviceTwoLocation?: string | null;
  charityInstructions?: string | null;
  primaryImageUrl?: string | null;
  qrImageUrl: string;
  exportUrl?: string;
  primaryUrl?: string;
  backupUrl?: string | null;
  candleCount?: number;
  isBackup?: boolean;
};

export type CropMetadata = {
  x: number;
  y: number;
  width: number;
  height: number;
  rotate?: number;
  scaleX?: number;
  scaleY?: number;
};
