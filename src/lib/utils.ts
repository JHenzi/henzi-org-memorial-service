import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})/;

function parseDateOnlyParts(value: string) {
  const match = value.match(DATE_ONLY_PATTERN);
  if (!match) {
    return null;
  }

  const [, year, month, day] = match;
  return {
    year: Number(year),
    month: Number(month),
    day: Number(day)
  };
}

export function parseDateOnlyInput(value: string) {
  const parts = parseDateOnlyParts(value);
  if (!parts) {
    return new Date(value);
  }

  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day, 12, 0, 0));
}

export function serializeDateOnly(value: string | Date | null | undefined) {
  if (!value) {
    return "";
  }

  if (typeof value === "string") {
    const parts = parseDateOnlyParts(value);
    if (parts) {
      return `${parts.year.toString().padStart(4, "0")}-${parts.month.toString().padStart(2, "0")}-${parts.day
        .toString()
        .padStart(2, "0")}`;
    }

    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return "";
    }

    return `${parsed.getUTCFullYear().toString().padStart(4, "0")}-${(parsed.getUTCMonth() + 1)
      .toString()
      .padStart(2, "0")}-${parsed.getUTCDate().toString().padStart(2, "0")}`;
  }

  return `${value.getUTCFullYear().toString().padStart(4, "0")}-${(value.getUTCMonth() + 1)
    .toString()
    .padStart(2, "0")}-${value.getUTCDate().toString().padStart(2, "0")}`;
}

export function formatDate(value: string | Date | null | undefined) {
  if (!value) {
    return "";
  }

  if (typeof value === "string") {
    const serialized = serializeDateOnly(value);
    if (serialized) {
      const parts = parseDateOnlyParts(serialized);
      if (parts) {
        return new Intl.DateTimeFormat("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC"
        }).format(new Date(Date.UTC(parts.year, parts.month - 1, parts.day)));
      }
    }
  }

  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

export function formatDateRange(birthDate?: string | null, deathDate?: string | null) {
  if (!birthDate && !deathDate) {
    return "";
  }

  return [formatDate(birthDate), formatDate(deathDate)].filter(Boolean).join(" - ");
}

export function slugSuffix() {
  return Math.random().toString(36).slice(2, 6);
}

export function absoluteUrl(path: string) {
  const base = process.env.APP_URL ?? "http://localhost:3000";
  return new URL(path, base).toString();
}

export function bytesToMb(bytes: number) {
  return Math.round((bytes / 1024 / 1024) * 100) / 100;
}
