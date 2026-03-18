import { resolveMemorialTheme } from "@/lib/memorial/themes";
import type { MemorialSnapshot } from "@/lib/types";
import { formatDateRange } from "@/lib/utils";

type ServiceItem = {
  title: string;
  date?: string | null;
  location?: string | null;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function paragraphs(content?: string | null) {
  if (!content) {
    return "";
  }

  return content
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function getServiceItems(snapshot: MemorialSnapshot): ServiceItem[] {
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

function serviceCards(snapshot: MemorialSnapshot) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId);
  const items = getServiceItems(snapshot);

  if (items.length === 0) {
    return "";
  }

  return `<div class="service-grid service-grid--${theme.serviceLayout}">
    ${items
      .map(
        (item) => `<article class="service-card service-card--${theme.serviceLayout}">
          <h3>${escapeHtml(item.title)}</h3>
          ${item.date ? `<p class="service-date">${escapeHtml(item.date)}</p>` : ""}
          ${item.location ? `<p class="service-location">${escapeHtml(item.location)}</p>` : ""}
        </article>`
      )
      .join("")}
  </div>`;
}

function remembranceMarkup(snapshot: MemorialSnapshot) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId);
  const remembrance = snapshot.shortRemembrance?.trim();

  if (!remembrance) {
    return {
      hero: "",
      banner: ""
    };
  }

  if (theme.quoteStyle === "banner") {
    return {
      hero: "",
      banner: `<section class="quote-strip"><p class="quote quote--banner">${escapeHtml(remembrance)}</p></section>`
    };
  }

  return {
    hero: `<p class="quote quote--${theme.quoteStyle}">${escapeHtml(remembrance)}</p>`,
    banner: ""
  };
}

function motifMarkup(
  style: ReturnType<typeof resolveMemorialTheme>["motifStyle"],
  side: "left" | "right"
) {
  const sideClass = side === "left" ? "motif motif--left" : "motif motif--right";

  switch (style) {
    case "botanical":
      return `<div class="${sideClass}"><svg fill="none" viewBox="0 0 160 160"><path d="M20 138c31-14 41-42 43-86 19 10 34 32 37 60 12-10 17-27 17-50 17 18 21 45 11 72" stroke="currentColor" stroke-width="2.5" /><path d="M62 53c10 18 17 40 18 66M97 78c6 11 10 24 12 39" stroke="currentColor" stroke-linecap="round" stroke-width="2" /></svg></div>`;
    case "stars":
      return `<div class="${sideClass}"><svg fill="none" viewBox="0 0 160 160"><path d="M45 24l4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" fill="currentColor" /><path d="M101 18l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="currentColor" /><path d="M117 67l4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" fill="currentColor" /></svg></div>`;
    case "clouds":
      return `<div class="${sideClass}"><svg fill="none" viewBox="0 0 176 140"><path d="M40 92c0-15 13-27 29-27 5 0 10 1 14 4 5-13 18-22 33-22 20 0 37 16 37 36 0 3 0 5-1 7" stroke="currentColor" stroke-linecap="round" stroke-width="3" /><path d="M23 104h118" stroke="currentColor" stroke-linecap="round" stroke-width="3" /></svg></div>`;
    case "moon":
      return `<div class="${sideClass}"><svg fill="none" viewBox="0 0 176 160"><path d="M95 32c-24 9-39 34-36 60 3 22 19 42 40 49-8 3-16 4-24 3-33-4-57-34-53-66 4-33 34-57 67-53 2 0 4 1 6 1Z" fill="currentColor" opacity="0.65" /><path d="M126 34l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8ZM144 73l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="currentColor" /></svg></div>`;
    case "kites":
      return `<div class="${sideClass}"><svg fill="none" viewBox="0 0 176 176"><path d="M40 36 68 18l18 27-27 17-19-26ZM103 63l26-16 18 28-27 16-17-28Z" stroke="currentColor" stroke-linejoin="round" stroke-width="3" /><path d="M54 62c6 16 7 28 3 38M119 91c6 15 7 29 2 42" stroke="currentColor" stroke-linecap="round" stroke-width="2.5" /><path d="m51 104 8 7-10 8m8 6 10 8-10 8" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" /></svg></div>`;
    case "petals":
      return `<div class="${sideClass}"><svg fill="currentColor" viewBox="0 0 160 160"><path d="M58 56c0-15 9-28 22-35 13 7 22 20 22 35-13 2-26 2-44 0Z" opacity="0.6" /><path d="M92 56c14-5 29-2 40 8-2 15-10 28-23 37-9-10-15-21-17-45Z" opacity="0.5" /><path d="M49 65c-13-5-28-2-39 7 2 15 10 29 23 37 9-10 15-21 16-44Z" opacity="0.5" /><circle cx="80" cy="80" r="11" /></svg></div>`;
    case "hearts":
      return `<div class="${sideClass}"><svg fill="currentColor" viewBox="0 0 160 160"><path d="M38 48c0-11 9-20 20-20 7 0 13 4 17 9 4-5 10-9 17-9 11 0 20 9 20 20 0 25-37 42-37 42S38 73 38 48Z" opacity="0.7" /><path d="M84 92c0-8 6-14 14-14 5 0 9 2 12 6 3-4 7-6 12-6 8 0 14 6 14 14 0 18-26 30-26 30S84 110 84 92Z" opacity="0.45" /></svg></div>`;
    case "ribbons":
      return `<div class="${sideClass}"><svg fill="none" viewBox="0 0 176 160"><path d="M18 58c28-27 58-34 88-21 14 6 28 8 52 4" stroke="currentColor" stroke-linecap="round" stroke-width="3" /><path d="M12 94c32-21 61-24 86-10 16 9 33 12 57 10" stroke="currentColor" stroke-linecap="round" stroke-width="2.5" /></svg></div>`;
    default:
      return "";
  }
}

export function buildFallbackOgSvg(snapshot: MemorialSnapshot) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId);
  const title = escapeHtml(snapshot.displayName || snapshot.childName);
  const remembrance = escapeHtml(snapshot.shortRemembrance || "In loving memory");
  const motif = escapeHtml(theme.motif);

  return `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="${theme.background}" />
      <rect x="48" y="48" width="1104" height="534" rx="34" fill="${theme.surface}" stroke="${theme.line}" />
      <circle cx="1010" cy="126" r="84" fill="${theme.accentSoft}" opacity="0.85" />
      <circle cx="188" cy="504" r="108" fill="${theme.accentSoft}" opacity="0.55" />
      <text x="108" y="158" fill="${theme.mutedText}" font-family="Georgia, serif" font-size="24" letter-spacing="4">IN LOVING MEMORY</text>
      <text x="108" y="274" fill="${theme.text}" font-family="Georgia, serif" font-size="74">${title}</text>
      <text x="108" y="338" fill="${theme.mutedText}" font-family="Arial, sans-serif" font-size="28">${remembrance}</text>
      <text x="108" y="416" fill="${theme.accent}" font-family="Arial, sans-serif" font-size="22">${motif}</text>
    </svg>
  `.trim();
}

export function memorialCss(themeId: MemorialSnapshot["templateId"], colorPaletteId?: MemorialSnapshot["colorPaletteId"]) {
  const theme = resolveMemorialTheme(themeId, colorPaletteId);
  const imageRadius =
    theme.heroShape === "oval" ? "40% / 28%" : theme.heroShape === "rounded" ? "28px" : "20px";
  const frameShadow =
    theme.frameStyle === "double"
      ? `0 0 0 10px ${theme.surfaceAlt}, 0 20px 44px rgba(40, 47, 60, 0.12)`
      : theme.frameStyle === "shadowed"
        ? "0 24px 50px rgba(40, 47, 60, 0.18)"
        : "0 18px 40px rgba(40, 47, 60, 0.08)";

  return `
    :root {
      --bg: ${theme.background};
      --surface: ${theme.surface};
      --surface-alt: ${theme.surfaceAlt};
      --text: ${theme.text};
      --muted: ${theme.mutedText};
      --accent: ${theme.accent};
      --accent-soft: ${theme.accentSoft};
      --line: ${theme.line};
      --display-font: ${theme.displayFont};
      --body-font: ${theme.bodyFont};
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: radial-gradient(circle at top left, rgba(255,255,255,0.88), transparent 35%), var(--bg);
      color: var(--text);
      font-family: var(--body-font), sans-serif;
      line-height: 1.7;
    }
    a { color: inherit; text-decoration: none; }
    img { display: block; max-width: 100%; }
    .page { min-height: 100vh; padding: 32px 16px; }
    .frame { max-width: 1100px; margin: 0 auto; }
    .card {
      position: relative;
      overflow: hidden;
      border-radius: 32px;
      border: 1px solid var(--line);
      background: var(--surface);
      box-shadow: 0 20px 50px rgba(40, 47, 60, 0.1);
    }
    .motif {
      position: absolute;
      color: color-mix(in srgb, var(--accent) 35%, transparent);
      pointer-events: none;
    }
    .motif svg { width: 176px; height: 176px; }
    .motif--left { left: 0; top: 0; }
    .motif--right { right: 0; bottom: 0; transform: scaleX(-1); opacity: 0.8; }
    .hero {
      position: relative;
      display: grid;
      gap: 36px;
      padding: 40px;
      border-bottom: 1px solid var(--line);
    }
    .hero--centered {
      background: linear-gradient(180deg, var(--surface) 0%, var(--surface-alt) 100%);
      text-align: center;
      justify-items: center;
    }
    .hero-copy { display: grid; gap: 18px; }
    .eyebrow {
      margin: 0;
      text-transform: uppercase;
      letter-spacing: 0.3em;
      font-size: 11px;
      color: var(--muted);
    }
    .name {
      margin: 0;
      font-size: clamp(42px, 8vw, 64px);
      line-height: 0.95;
      font-family: var(--display-font), serif;
    }
    .subname, .dates, .hero-note {
      color: var(--muted);
      margin: 0;
      font-size: 18px;
    }
    .hero-note { font-size: 14px; }
    .hero-media {
      display: flex;
      justify-content: center;
    }
    .hero-image {
      width: min(100%, 340px);
      height: 420px;
      object-fit: cover;
      border: 1px solid var(--line);
      box-shadow: ${frameShadow};
      border-radius: ${imageRadius};
      background: white;
    }
    .quote {
      margin: 0;
      font-style: italic;
    }
    .quote--hero {
      max-width: 700px;
      border: 1px solid var(--line);
      background: var(--surface-alt);
      border-radius: 26px;
      padding: 16px 20px;
      font-size: 20px;
      color: var(--text);
    }
    .quote--quiet {
      max-width: 700px;
      font-size: 20px;
      color: var(--muted);
    }
    .quote-strip {
      position: relative;
      border-bottom: 1px solid var(--line);
      background: color-mix(in srgb, var(--accent-soft) 70%, transparent);
      padding: 24px 40px;
    }
    .quote--banner {
      max-width: 800px;
      margin: 0 auto;
      text-align: center;
      font-size: 26px;
      color: var(--text);
    }
    .content {
      position: relative;
      padding: 40px;
      display: grid;
      gap: 32px;
    }
    .section {
      display: grid;
      gap: 14px;
    }
    .section--cards {
      border: 1px solid var(--line);
      background: var(--surface-alt);
      border-radius: 24px;
      padding: 20px;
    }
    .section--tinted {
      background: color-mix(in srgb, var(--accent-soft) 55%, transparent);
      border-radius: 24px;
      padding: 20px;
    }
    .section h2 {
      margin: 0;
      font-size: 28px;
      font-family: var(--display-font), serif;
    }
    .section-copy p {
      margin: 0 0 16px;
      font-size: 18px;
      color: var(--text);
    }
    .service-grid {
      display: grid;
      gap: 16px;
      margin-top: 8px;
    }
    .service-grid--grid {
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    }
    .service-grid--stack,
    .service-grid--rails {
      grid-template-columns: 1fr;
    }
    .service-card {
      border: 1px solid var(--line);
      border-radius: 22px;
      padding: 20px;
      background: rgba(255,255,255,0.7);
    }
    .service-card--rails {
      border-left: 5px solid var(--accent);
      background: var(--surface-alt);
    }
    .service-card h3 {
      margin: 0;
      font-size: 20px;
      color: var(--text);
    }
    .service-date,
    .service-location {
      margin: 8px 0 0;
      color: var(--muted);
      font-size: 14px;
    }
    .actions {
      position: relative;
      border-top: 1px solid var(--line);
      padding: 24px 40px 32px;
      background: ${theme.appearance === "dark" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.35)"};
    }
    .action-list {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      border: 1px solid var(--line);
      border-radius: 999px;
      padding: 10px 18px;
      background: color-mix(in srgb, var(--surface) 70%, transparent);
      font-size: 14px;
      font-weight: 600;
    }
    .footer-note {
      margin: 12px 0 0;
      font-size: 12px;
      color: var(--muted);
    }
    @media (min-width: 900px) {
      .hero--split {
        grid-template-columns: 1.05fr 0.95fr;
        align-items: center;
      }
      .hero--story {
        grid-template-columns: 1fr 1fr;
        align-items: center;
      }
      .hero--no-photo {
        grid-template-columns: 1fr;
        justify-items: ${theme.heroLayout === "centered" ? "center" : "start"};
      }
      .section {
        grid-template-columns: 220px 1fr;
        gap: 24px;
      }
    }
    @media (max-width: 899px) {
      .hero,
      .content,
      .actions,
      .quote-strip {
        padding-left: 24px;
        padding-right: 24px;
      }
      .motif svg {
        width: 138px;
        height: 138px;
      }
    }
  `.trim();
}

export function renderMemorialHtml(snapshot: MemorialSnapshot) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId);
  const hasPhoto = Boolean(snapshot.primaryImageUrl);
  const remembrance = remembranceMarkup(snapshot);
  const sectionClass =
    theme.sectionStyle === "cards"
      ? "section section--cards"
      : theme.sectionStyle === "tinted"
        ? "section section--tinted"
        : "section";
  const section = (title: string, content?: string | null) =>
    content
      ? `<section class="${sectionClass}"><h2>${escapeHtml(title)}</h2><div class="section-copy">${paragraphs(content)}</div></section>`
      : "";
  const servicesSection =
    snapshot.serviceDetails || getServiceItems(snapshot).length > 0
      ? `<section class="${sectionClass}"><h2>Services And Gathering</h2><div class="section-copy">
          ${paragraphs(snapshot.serviceDetails)}
          ${serviceCards(snapshot)}
        </div></section>`
      : "";
  const canonicalLink = snapshot.primaryUrl
    ? `<link rel="canonical" href="${escapeHtml(snapshot.primaryUrl)}" />`
    : "";
  const robots = snapshot.isBackup ? `<meta name="robots" content="noindex" />` : "";
  const actionPills = [
    snapshot.exportUrl && !snapshot.isBackup
      ? `<a class="pill" href="${escapeHtml(snapshot.exportUrl)}">Export memorial</a>`
      : "",
    `<a class="pill" href="${escapeHtml(snapshot.qrImageUrl)}">Download QR code</a>`,
    !snapshot.isBackup ? `<span class="pill">Light a candle · ${snapshot.candleCount ?? 0}</span>` : ""
  ]
    .filter(Boolean)
    .join("");

  const heroMedia = hasPhoto
    ? `<div class="hero-media">
          <img class="hero-image" src="${escapeHtml(snapshot.primaryImageUrl || "")}" alt="${escapeHtml(snapshot.childName)} memorial portrait" />
        </div>`
    : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(snapshot.childName)} | Memorial</title>
    <meta name="description" content="${escapeHtml(
      snapshot.shortRemembrance || `Memorial for ${snapshot.childName}`
    )}" />
    <meta property="og:title" content="${escapeHtml(snapshot.childName)} | Memorial" />
    <meta property="og:description" content="${escapeHtml(
      snapshot.shortRemembrance || `In loving memory of ${snapshot.childName}`
    )}" />
    <meta property="og:image" content="./assets/og.png" />
    ${canonicalLink}
    ${robots}
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <main class="page">
      <div class="frame">
        <article class="card">
          ${motifMarkup(theme.motifStyle, "left")}
          ${motifMarkup(theme.motifStyle, "right")}
          <section class="hero hero--${theme.heroLayout}${hasPhoto ? "" : " hero--no-photo"}">
            <div class="hero-copy">
              <p class="eyebrow">In Loving Memory</p>
              <h1 class="name">${escapeHtml(snapshot.displayName || snapshot.childName)}</h1>
              ${snapshot.displayName ? `<p class="subname">${escapeHtml(snapshot.childName)}</p>` : ""}
              <p class="dates">${escapeHtml(formatDateRange(snapshot.birthDate, snapshot.deathDate))}</p>
              ${remembrance.hero}
              <p class="hero-note">${escapeHtml(theme.motif)}</p>
            </div>
            ${heroMedia}
          </section>
          ${remembrance.banner}
          <section class="content">
            ${section("Remembering", snapshot.obituaryBody)}
            ${section("Favorite Things", snapshot.favoriteThings)}
            ${section("Family and Loved Ones", snapshot.familyMessage)}
            ${servicesSection}
            ${section("Ways to Honor", snapshot.charityInstructions)}
          </section>
          <section class="actions">
            <div class="action-list">${actionPills}</div>
            ${
              snapshot.isBackup
                ? `<p class="footer-note">Backup memorial page. The primary memorial remains the canonical version.</p>`
                : ""
            }
          </section>
        </article>
      </div>
    </main>
  </body>
</html>`;
}
