import { getMemorialTheme } from "@/lib/memorial/themes";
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
  const theme = getMemorialTheme(snapshot.templateId);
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
  const theme = getMemorialTheme(snapshot.templateId);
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

export function memorialCss(themeId: MemorialSnapshot["templateId"]) {
  const theme = getMemorialTheme(themeId);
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
      overflow: hidden;
      border-radius: 32px;
      border: 1px solid var(--line);
      background: var(--surface);
      box-shadow: 0 20px 50px rgba(40, 47, 60, 0.1);
    }
    .hero {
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
    .photo-stack {
      position: relative;
      width: 340px;
      min-height: 390px;
    }
    .photo-stack .hero-image {
      position: absolute;
      background: white;
    }
    .photo-stack .hero-image:nth-child(1) {
      left: 0;
      top: 48px;
      width: 170px;
      height: 220px;
      transform: rotate(-6deg);
      background: var(--surface-alt);
    }
    .photo-stack .hero-image:nth-child(2) {
      right: 0;
      top: 0;
      width: 150px;
      height: 200px;
      transform: rotate(6deg);
    }
    .photo-stack .hero-image:nth-child(3) {
      left: 48px;
      bottom: 0;
      width: 210px;
      height: 260px;
      transform: rotate(3deg);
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
      border-top: 1px solid var(--line);
      padding: 24px 40px 32px;
      background: rgba(255,255,255,0.35);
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
      background: white;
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
      .photo-stack {
        width: 280px;
        min-height: 320px;
      }
      .photo-stack .hero-image:nth-child(1) {
        width: 140px;
        height: 180px;
      }
      .photo-stack .hero-image:nth-child(2) {
        width: 130px;
        height: 170px;
      }
      .photo-stack .hero-image:nth-child(3) {
        width: 180px;
        height: 220px;
      }
    }
  `.trim();
}

export function renderMemorialHtml(snapshot: MemorialSnapshot) {
  const theme = getMemorialTheme(snapshot.templateId);
  const remembrance = remembranceMarkup(snapshot);
  const sectionClass =
    theme.sectionStyle === "cards" ? "section section--cards" : theme.sectionStyle === "tinted" ? "section section--tinted" : "section";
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

  const heroMedia =
    theme.heroLayout === "story"
      ? `<div class="hero-media"><div class="photo-stack">
          <img class="hero-image" src="${escapeHtml(snapshot.primaryImageUrl)}" alt="${escapeHtml(snapshot.childName)} memorial portrait" />
          <img class="hero-image" src="${escapeHtml(snapshot.primaryImageUrl)}" alt="${escapeHtml(snapshot.childName)} memorial portrait" />
          <img class="hero-image" src="${escapeHtml(snapshot.primaryImageUrl)}" alt="${escapeHtml(snapshot.childName)} memorial portrait" />
        </div></div>`
      : `<div class="hero-media">
          <img class="hero-image" src="${escapeHtml(snapshot.primaryImageUrl)}" alt="${escapeHtml(snapshot.childName)} memorial portrait" />
        </div>`;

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
    <meta property="og:image" content="${escapeHtml(snapshot.primaryImageUrl)}" />
    ${canonicalLink}
    ${robots}
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <main class="page">
      <div class="frame">
        <article class="card">
          <section class="hero hero--${theme.heroLayout}">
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
