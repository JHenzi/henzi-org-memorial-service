import type { MemorialSnapshot } from "@/lib/types";
import type { TemplateVariant } from "@/lib/memorial/themes";
import { formatDateRange } from "@/lib/utils";

export type ServiceItem = {
  title: string;
  date?: string | null;
  location?: string | null;
};

export type MemorialSection = {
  key: string;
  title: string;
  emoji?: string;
  content: string;
};

export function getDisplayTitle(snapshot: MemorialSnapshot) {
  return snapshot.displayName || snapshot.childName;
}

export function getDateLine(snapshot: MemorialSnapshot) {
  return formatDateRange(snapshot.birthDate, snapshot.deathDate);
}

export function getServiceItems(snapshot: MemorialSnapshot): ServiceItem[] {
  const items: ServiceItem[] = [];

  if (snapshot.serviceOneTitle) {
    items.push({
      title: snapshot.serviceOneTitle,
      date: snapshot.serviceOneDate,
      location: snapshot.serviceOneLocation
    });
  }

  if (snapshot.serviceTwoTitle) {
    items.push({
      title: snapshot.serviceTwoTitle,
      date: snapshot.serviceTwoDate,
      location: snapshot.serviceTwoLocation
    });
  }

  return items;
}

export function splitParagraphs(content?: string | null) {
  if (!content) {
    return [];
  }

  return content
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "M";
  }

  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export function getMemorialSections(snapshot: MemorialSnapshot, variant: TemplateVariant): MemorialSection[] {
  const sections: MemorialSection[] = [
    {
      key: "story",
      title:
        variant === "ethereal"
          ? "Our Precious Angel"
          : variant === "classic"
            ? "A Life Remembered"
            : variant === "whimsical"
              ? "A Bright and Joyful Spirit"
              : "A Beautiful Journey",
      emoji:
        variant === "ethereal"
          ? "🕊️"
          : variant === "whimsical"
            ? "✨"
            : variant === "nature"
              ? "🌿"
              : undefined,
      content: snapshot.obituaryBody
    }
  ];

  if (snapshot.favoriteThings) {
    sections.push({
      key: "favorites",
      title: variant === "whimsical" ? "Favorite Little Things" : "Favorite Things",
      emoji: variant === "whimsical" ? "🌈" : variant === "nature" ? "🍃" : undefined,
      content: snapshot.favoriteThings
    });
  }

  if (snapshot.familyMessage) {
    sections.push({
      key: "family",
      title: variant === "classic" ? "Family and Loved Ones" : "Held in Love",
      emoji: variant === "ethereal" ? "🤍" : variant === "whimsical" ? "💛" : undefined,
      content: snapshot.familyMessage
    });
  }

  if (snapshot.charityInstructions) {
    sections.push({
      key: "honor",
      title: variant === "classic" ? "Memorial Gifts" : "Ways to Honor",
      emoji: variant === "nature" ? "🕯️" : undefined,
      content: snapshot.charityInstructions
    });
  }

  return sections;
}

export function getServiceHeading(variant: TemplateVariant) {
  switch (variant) {
    case "ethereal":
      return "Celebration of Life";
    case "classic":
      return "Services";
    case "whimsical":
      return "A Celebration of Life";
    case "nature":
      return "Services & Gathering";
    default:
      return "Services";
  }
}

export function getServiceSubheading(variant: TemplateVariant) {
  switch (variant) {
    case "ethereal":
      return "Honoring their beautiful journey";
    case "nature":
      return "Honoring a life rooted in love";
    case "whimsical":
      return "Gatherings to remember and celebrate";
    default:
      return "";
  }
}

export function getHeroQuote(snapshot: MemorialSnapshot) {
  return snapshot.shortRemembrance?.trim() || "";
}

