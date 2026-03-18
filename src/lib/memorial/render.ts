import {
  getDateLine,
  getDisplayTitle,
  getHeroQuote,
  getInitials,
  getMemorialSections,
  getServiceHeading,
  getServiceItems,
  getServiceSubheading,
  splitParagraphs
} from "@/lib/memorial/content";
import { getTemplateVariant, resolveMemorialTheme } from "@/lib/memorial/themes";
import type { MemorialSnapshot } from "@/lib/types";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function paragraphMarkup(content?: string | null) {
  return splitParagraphs(content)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function heroPortrait(snapshot: MemorialSnapshot, className: string, tone: "light" | "dark" | "whimsical" | "nature") {
  if (snapshot.primaryImageUrl) {
    return `<img class="${className}" src="${escapeHtml(snapshot.primaryImageUrl)}" alt="${escapeHtml(snapshot.childName)} memorial portrait" />`;
  }

  const initials = escapeHtml(getInitials(getDisplayTitle(snapshot)));
  const toneClass =
    tone === "dark"
      ? "portrait-fallback portrait-fallback--dark"
      : tone === "whimsical"
        ? "portrait-fallback portrait-fallback--whimsical"
        : tone === "nature"
          ? "portrait-fallback portrait-fallback--nature"
          : "portrait-fallback portrait-fallback--light";

  return `<div class="${className} ${toneClass}">${initials}</div>`;
}

function renderActionPills(snapshot: MemorialSnapshot) {
  const pills = [
    !snapshot.isBackup ? `<button class="action-pill" type="button">Share memorial</button>` : "",
    snapshot.exportUrl && !snapshot.isBackup
      ? `<a class="action-pill" href="${escapeHtml(snapshot.exportUrl)}">Export memorial</a>`
      : "",
    `<a class="action-pill" href="${escapeHtml(snapshot.qrImageUrl)}">Download QR code</a>`,
    !snapshot.isBackup ? `<span class="action-pill">Light a candle · ${snapshot.candleCount ?? 0}</span>` : ""
  ]
    .filter(Boolean)
    .join("");

  return `<div class="action-list">${pills}</div>`;
}

function renderStorySections(snapshot: MemorialSnapshot) {
  const variant = getTemplateVariant(snapshot.templateId);

  return getMemorialSections(snapshot, variant)
    .map((section) => {
      const emoji = section.emoji ? `<span class="section-emoji">${escapeHtml(section.emoji)}</span>` : "";
      return `<section class="story-section story-section--${variant}">
        <h2>${emoji}<span>${escapeHtml(section.title)}</span></h2>
        <div class="section-copy">${paragraphMarkup(section.content)}</div>
      </section>`;
    })
    .join("");
}

function renderServiceList(snapshot: MemorialSnapshot, variant: ReturnType<typeof getTemplateVariant>) {
  const items = getServiceItems(snapshot);

  if (!snapshot.serviceDetails && items.length === 0) {
    return "";
  }

  if (variant === "classic") {
    return `<section class="services services--classic">
      <h2>${escapeHtml(getServiceHeading("classic"))}</h2>
      ${snapshot.serviceDetails ? `<p class="services-intro">${escapeHtml(snapshot.serviceDetails)}</p>` : ""}
      <div class="classic-service-grid">
        ${items
          .map(
            (item) => `<div class="classic-service-item">
              <h3>${escapeHtml(item.title)}</h3>
              ${item.date ? `<p><strong>Date:</strong> ${escapeHtml(item.date)}</p>` : ""}
              ${item.location ? `<p>${escapeHtml(item.location)}</p>` : ""}
            </div>`
          )
          .join("")}
      </div>
    </section>`;
  }

  if (variant === "whimsical") {
    return `<aside class="whimsical-side-card">
      <h2>${escapeHtml(getServiceHeading("whimsical"))}</h2>
      ${snapshot.serviceDetails ? `<p class="services-intro">${escapeHtml(snapshot.serviceDetails)}</p>` : ""}
      <div class="whimsical-service-list">
        ${items
          .map(
            (item) => `<div class="whimsical-service-item">
              <p class="title">${escapeHtml(item.title)}</p>
              ${item.date ? `<p>${escapeHtml(item.date)}</p>` : ""}
              ${item.location ? `<p>${escapeHtml(item.location)}</p>` : ""}
            </div>`
          )
          .join("")}
      </div>
      ${
        snapshot.charityInstructions
          ? `<div class="whimsical-honor"><p class="eyebrow">Ways to Honor</p><p>${escapeHtml(snapshot.charityInstructions)}</p></div>`
          : ""
      }
    </aside>`;
  }

  const cards = items
    .map((item, index) => {
      const icon = variant === "nature" && index === 1 ? "pin" : index === 1 ? "wing" : "calendar";
      return `<article class="service-card service-card--${variant}">
        <div class="service-icon">${renderServiceIcon(icon)}</div>
        <h3>${escapeHtml(item.title)}</h3>
        ${item.date ? `<p class="service-date">${escapeHtml(item.date)}</p>` : ""}
        ${item.location ? `<p class="service-location">${escapeHtml(item.location)}</p>` : ""}
      </article>`;
    })
    .join("");

  const tributeCard =
    variant === "nature" && snapshot.charityInstructions
      ? `<article class="service-card service-card--nature">
          <div class="service-icon">♡</div>
          <h3>Tribute Gifts</h3>
          <p class="service-location">${escapeHtml(snapshot.charityInstructions)}</p>
        </article>`
      : "";

  return `<section class="services services--${variant}">
    <div class="services-header">
      <h2>${escapeHtml(getServiceHeading(variant))}</h2>
      ${getServiceSubheading(variant) ? `<p>${escapeHtml(getServiceSubheading(variant))}</p>` : ""}
      ${snapshot.serviceDetails ? `<p class="services-intro">${escapeHtml(snapshot.serviceDetails)}</p>` : ""}
    </div>
    <div class="service-grid service-grid--${variant}">${cards}${tributeCard}</div>
  </section>`;
}

function renderServiceIcon(icon: "calendar" | "wing" | "pin") {
  if (icon === "wing") {
    return `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 21 3.772 11.096A17.95 17.95 0 0 1 12 3v18Z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>`;
  }

  if (icon === "pin") {
    return `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657 13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0Z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path><path d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>`;
  }

  return `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>`;
}

function renderEthereal(snapshot: MemorialSnapshot) {
  const quote = getHeroQuote(snapshot);
  return `<article class="memorial-card memorial-card--ethereal">
    <header class="hero hero--ethereal">
      <div class="hero-inner hero-inner--ethereal">
        <div class="portrait-wrap">${heroPortrait(snapshot, "portrait portrait--ethereal", "light")}</div>
        <h1>${escapeHtml(getDisplayTitle(snapshot))}</h1>
        ${snapshot.displayName ? `<p class="subname">${escapeHtml(snapshot.childName)}</p>` : ""}
        <p class="date-line">${escapeHtml(getDateLine(snapshot))}</p>
        <div class="divider"></div>
        ${quote ? `<p class="quote quote--ethereal">${escapeHtml(quote)}</p>` : ""}
      </div>
    </header>
    <section class="content content--ethereal">${renderStorySections(snapshot)}</section>
    ${renderServiceList(snapshot, "ethereal")}
    <footer class="footer footer--ethereal">
      <p class="footer-title">Rest peacefully</p>
      <div class="divider divider--small"></div>
      ${renderActionPills(snapshot)}
      ${snapshot.isBackup ? `<p class="backup-note">Backup memorial page. The primary memorial remains the canonical version.</p>` : ""}
    </footer>
  </article>`;
}

function renderClassic(snapshot: MemorialSnapshot) {
  const quote = getHeroQuote(snapshot);
  return `<article class="memorial-card memorial-card--classic">
    <div class="classic-shell">
      <header class="hero hero--classic">
        <p class="eyebrow">In Loving Memory</p>
        <h1>${escapeHtml(getDisplayTitle(snapshot))}</h1>
        ${snapshot.displayName ? `<p class="subname">${escapeHtml(snapshot.childName)}</p>` : ""}
        <p class="date-line">${escapeHtml(getDateLine(snapshot))}</p>
      </header>
      <section class="classic-portrait">${heroPortrait(snapshot, "portrait portrait--classic", "dark")}</section>
      ${quote ? `<p class="quote quote--classic">${escapeHtml(quote)}</p>` : ""}
      <section class="content content--classic">${renderStorySections(snapshot)}</section>
      ${renderServiceList(snapshot, "classic")}
    </div>
    <footer class="footer footer--classic">
      <p>${escapeHtml(snapshot.charityInstructions || "Thank you for honoring this precious life with love and remembrance.")}</p>
      ${renderActionPills(snapshot)}
      ${snapshot.isBackup ? `<p class="backup-note">Backup memorial page. The primary memorial remains the canonical version.</p>` : ""}
    </footer>
  </article>`;
}

function renderWhimsical(snapshot: MemorialSnapshot) {
  const quote = getHeroQuote(snapshot);
  return `<article class="memorial-card memorial-card--whimsical">
    <header class="hero hero--whimsical">
      <div class="hero-inner hero-inner--whimsical">
        <div class="portrait-ring">${heroPortrait(snapshot, "portrait portrait--whimsical", "whimsical")}</div>
        <h1>${escapeHtml(getDisplayTitle(snapshot))}</h1>
        <p class="date-line">${escapeHtml(getDateLine(snapshot))}</p>
        ${quote ? `<p class="quote quote--whimsical">${escapeHtml(quote)}</p>` : ""}
      </div>
    </header>
    <div class="whimsical-grid">
      <section class="content content--whimsical">${renderStorySections(snapshot)}</section>
      ${renderServiceList(snapshot, "whimsical")}
    </div>
    <footer class="footer footer--whimsical">
      <div class="sparkles"><span>✦</span><span>✦</span><span>✦</span></div>
      ${renderActionPills(snapshot)}
      ${snapshot.isBackup ? `<p class="backup-note">Backup memorial page. The primary memorial remains the canonical version.</p>` : ""}
    </footer>
  </article>`;
}

function renderNature(snapshot: MemorialSnapshot) {
  const quote = getHeroQuote(snapshot);
  return `<article class="memorial-card memorial-card--nature">
    <header class="hero hero--nature">
      <div class="hero-inner hero-inner--nature">
        <div class="portrait-badge-wrap">
          <div class="portrait-badge">🌿</div>
          ${heroPortrait(snapshot, "portrait portrait--nature", "nature")}
        </div>
        <h1>${escapeHtml(getDisplayTitle(snapshot))}</h1>
        ${quote ? `<p class="quote quote--nature">${escapeHtml(quote)}</p>` : ""}
        <p class="date-line">${escapeHtml(getDateLine(snapshot))}</p>
      </div>
    </header>
    <div class="nature-grid">
      <section class="content content--nature">${renderStorySections(snapshot)}</section>
      <aside class="nature-side-card">
        <p class="eyebrow">Ways to Honor</p>
        <p>${escapeHtml(snapshot.charityInstructions || "A memorial page that feels rooted, peaceful, and full of care.")}</p>
      </aside>
    </div>
    ${renderServiceList(snapshot, "nature")}
    <footer class="footer footer--nature">
      <p class="footer-overline">Forever in our hearts</p>
      ${renderActionPills(snapshot)}
      ${snapshot.isBackup ? `<p class="backup-note">Backup memorial page. The primary memorial remains the canonical version.</p>` : ""}
    </footer>
  </article>`;
}

export function buildFallbackOgSvg(snapshot: MemorialSnapshot) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId, snapshot.motifStyleId);
  const title = escapeHtml(getDisplayTitle(snapshot));
  const remembrance = escapeHtml(getHeroQuote(snapshot) || "In loving memory");

  return `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="${theme.background}" />
      <rect x="48" y="48" width="1104" height="534" rx="34" fill="${theme.surface}" stroke="${theme.line}" />
      <circle cx="1010" cy="126" r="84" fill="${theme.accentSoft}" opacity="0.85" />
      <circle cx="188" cy="504" r="108" fill="${theme.accentSoft}" opacity="0.55" />
      <text x="108" y="158" fill="${theme.mutedText}" font-family="Georgia, serif" font-size="24" letter-spacing="4">IN LOVING MEMORY</text>
      <text x="108" y="274" fill="${theme.text}" font-family="Georgia, serif" font-size="74">${title}</text>
      <text x="108" y="338" fill="${theme.mutedText}" font-family="Arial, sans-serif" font-size="28">${remembrance}</text>
    </svg>
  `.trim();
}

export function memorialCss(
  themeId: MemorialSnapshot["templateId"],
  colorPaletteId?: MemorialSnapshot["colorPaletteId"],
  motifStyleId?: MemorialSnapshot["motifStyleId"]
) {
  const theme = resolveMemorialTheme(themeId, colorPaletteId, motifStyleId);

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
      color: var(--text);
      background: var(--bg);
      font-family: var(--body-font), sans-serif;
      line-height: 1.7;
    }
    a { color: inherit; text-decoration: none; }
    button { font: inherit; }
    img { display: block; max-width: 100%; }
    .page { min-height: 100vh; padding: 32px 16px; }
    .frame { max-width: 1320px; margin: 0 auto; }
    .memorial-card {
      position: relative;
      overflow: hidden;
      border-radius: 34px;
      border: 1px solid var(--line);
      box-shadow: 0 30px 90px rgba(15, 23, 42, 0.16);
    }
    .memorial-card--ethereal {
      background: linear-gradient(180deg, #fcfaf7 0%, #f4efe9 100%);
      color: #1f2a38;
    }
    .memorial-card--classic {
      max-width: 860px;
      margin: 0 auto;
      background: #16171a;
      color: #edf2f7;
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.45);
    }
    .memorial-card--whimsical {
      background: #111b30;
      color: #f8fafc;
      box-shadow: 0 30px 90px rgba(7, 11, 22, 0.55);
    }
    .memorial-card--nature {
      background: #142638;
      color: #edf4ef;
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.48);
    }
    .hero {
      position: relative;
      text-align: center;
    }
    .hero h1 {
      margin: 0;
      font-family: var(--display-font), serif;
      line-height: 0.98;
    }
    .hero .subname,
    .date-line {
      margin: 0;
      color: var(--muted);
    }
    .hero--ethereal {
      padding: 56px 24px 64px;
      background: linear-gradient(180deg, rgba(255,255,255,0.7), transparent);
    }
    .hero-inner--ethereal { max-width: 900px; margin: 0 auto; }
    .hero--ethereal h1 {
      margin-top: 36px;
      font-size: clamp(42px, 7vw, 68px);
      color: #182130;
      font-style: italic;
    }
    .hero--ethereal .date-line {
      margin-top: 16px;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.26em;
      text-transform: uppercase;
      color: var(--accent);
    }
    .hero--classic {
      padding: 56px 24px 0;
    }
    .hero--classic .eyebrow {
      margin: 0;
      color: var(--accent);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.36em;
      text-transform: uppercase;
    }
    .hero--classic h1 {
      margin-top: 18px;
      font-size: clamp(48px, 7vw, 68px);
      color: #fff;
      font-style: italic;
    }
    .hero--classic .date-line {
      margin-top: 16px;
      font-size: 22px;
      font-weight: 300;
      font-style: italic;
      color: #99a6b8;
    }
    .hero--whimsical {
      padding: 56px 24px 64px;
      overflow: hidden;
    }
    .hero-inner--whimsical { position: relative; z-index: 1; max-width: 900px; margin: 0 auto; }
    .hero--whimsical h1 {
      margin-top: 24px;
      font-size: clamp(42px, 7vw, 66px);
      color: #fff;
      font-weight: 600;
    }
    .hero--whimsical .date-line {
      margin-top: 14px;
      font-size: 24px;
      font-weight: 600;
      color: #87ceeb;
    }
    .hero--nature {
      padding: 48px 24px 64px;
    }
    .hero-inner--nature { max-width: 960px; margin: 0 auto; }
    .hero--nature h1 {
      margin-top: 0;
      font-size: clamp(42px, 7vw, 66px);
      color: #fff;
      font-weight: 300;
    }
    .hero--nature .date-line {
      margin-top: 18px;
      font-size: 20px;
      color: #94a3b8;
    }
    .portrait-wrap,
    .classic-portrait,
    .portrait-ring,
    .portrait-badge-wrap {
      display: flex;
      justify-content: center;
    }
    .portrait {
      object-fit: cover;
    }
    .portrait--ethereal {
      width: 288px;
      height: 288px;
      border-radius: 999px;
      border: 10px solid white;
      box-shadow: 0 30px 70px rgba(31, 42, 56, 0.14);
    }
    .portrait--classic {
      width: min(100%, 420px);
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.08);
      padding: 12px;
      background: rgba(255,255,255,0.02);
      filter: grayscale(1);
    }
    .portrait-ring {
      display: inline-flex;
      border-radius: 999px;
      padding: 4px;
      background: linear-gradient(135deg, #ffd24b 0%, #197fe6 50%, #87ceeb 100%);
    }
    .portrait--whimsical {
      width: 192px;
      height: 192px;
      border-radius: 999px;
      border: 4px solid #111b30;
    }
    .portrait-badge-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .portrait--nature {
      width: 256px;
      height: 256px;
      border-radius: 999px;
      border: 4px solid rgba(127,188,136,0.35);
      padding: 8px;
      background: rgba(255,255,255,0.02);
    }
    .portrait-fallback {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--display-font), serif;
      font-size: 54px;
      font-style: normal;
    }
    .portrait-fallback--light {
      background: linear-gradient(135deg, rgba(25,127,230,0.1), rgba(201,169,97,0.12));
      color: #475569;
    }
    .portrait-fallback--dark {
      background: linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04));
      color: #fff;
      filter: none;
    }
    .portrait-fallback--whimsical {
      background: linear-gradient(135deg, rgba(255,210,75,0.35), rgba(135,206,235,0.25));
      color: #fff;
    }
    .portrait-fallback--nature {
      background: linear-gradient(135deg, rgba(127,188,136,0.28), rgba(148,163,184,0.18));
      color: #fff;
    }
    .portrait-badge {
      position: absolute;
      right: -8px;
      bottom: -8px;
      padding: 12px 16px;
      border-radius: 999px;
      background: #4b5e4c;
      color: white;
      box-shadow: 0 12px 30px rgba(0,0,0,0.3);
      z-index: 1;
    }
    .divider {
      width: 96px;
      height: 1px;
      margin: 18px auto 0;
      background: rgba(148,163,184,0.3);
    }
    .divider--small {
      width: 64px;
      margin-top: 18px;
    }
    .quote {
      margin: 0 auto;
      font-family: var(--display-font), serif;
      font-style: italic;
      line-height: 1.6;
    }
    .quote--ethereal {
      margin-top: 24px;
      max-width: 760px;
      font-size: 28px;
      color: #64748b;
    }
    .quote--classic {
      margin-top: 0;
      max-width: 760px;
      padding: 0 24px 40px;
      text-align: center;
      font-size: 30px;
      color: #cbd5e1;
    }
    .quote--whimsical {
      margin-top: 12px;
      max-width: 760px;
      font-size: 18px;
      color: #cbd5e1;
    }
    .quote--nature {
      margin-top: 18px;
      max-width: 760px;
      font-size: 24px;
      color: #a8a29e;
    }
    .content {
      position: relative;
    }
    .content--ethereal {
      max-width: 760px;
      margin: 0 auto;
      padding: 0 24px 64px;
    }
    .content--classic {
      padding: 0 24px 48px;
    }
    .content--whimsical,
    .content--nature {
      padding: 0;
    }
    .story-section { margin-bottom: 48px; }
    .story-section h2 {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 0 0 24px;
      font-family: var(--display-font), serif;
    }
    .story-section--ethereal {
      text-align: center;
    }
    .story-section--ethereal h2 {
      display: inline-flex;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(148,163,184,0.2);
      color: #1f2937;
      font-size: 36px;
    }
    .story-section--classic h2 {
      color: white;
      font-size: 36px;
    }
    .story-section--whimsical {
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 28px;
      padding: 32px;
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(12px);
    }
    .story-section--whimsical h2 {
      color: white;
      font-size: 32px;
    }
    .story-section--nature h2 {
      display: inline-flex;
      border-bottom: 1px solid rgba(127,188,136,0.25);
      padding-bottom: 12px;
      color: #86efac;
      font-size: 13px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
    }
    .story-section .section-copy p {
      margin: 0 0 24px;
      font-size: 18px;
    }
    .story-section--ethereal .section-copy p { color: #475569; }
    .story-section--classic .section-copy p { color: #cbd5e1; font-weight: 300; }
    .story-section--whimsical .section-copy p,
    .story-section--nature .section-copy p { color: #cbd5e1; }
    .story-section--nature .section-copy p { color: #cbd5e1; }
    .services {
      position: relative;
    }
    .services--ethereal {
      border-top: 1px solid rgba(148,163,184,0.16);
      border-bottom: 1px solid rgba(148,163,184,0.16);
      background: rgba(255,255,255,0.6);
      padding: 64px 24px;
    }
    .services-header {
      max-width: 900px;
      margin: 0 auto;
      text-align: center;
    }
    .services-header h2 {
      margin: 0;
      font-family: var(--display-font), serif;
      font-size: 40px;
    }
    .services-header p { margin: 12px auto 0; max-width: 720px; }
    .services-intro { line-height: 1.7; }
    .service-grid {
      display: grid;
      gap: 24px;
      max-width: 960px;
      margin: 40px auto 0;
    }
    .service-grid--ethereal { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .service-grid--nature { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .service-card {
      border-radius: 22px;
      padding: 32px 24px;
      text-align: center;
    }
    .service-card--ethereal {
      border: 1px solid #f1f5f9;
      background: white;
      box-shadow: 0 4px 18px rgba(15, 23, 42, 0.06);
      color: #1f2937;
    }
    .service-card--nature {
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.05);
      color: #fff;
    }
    .service-icon {
      display: flex;
      width: 48px;
      height: 48px;
      margin: 0 auto;
      align-items: center;
      justify-content: center;
      border-radius: 999px;
      color: var(--accent);
      background: rgba(25,127,230,0.08);
    }
    .service-card--nature .service-icon {
      background: rgba(127,188,136,0.2);
    }
    .service-icon svg {
      width: 24px;
      height: 24px;
    }
    .service-card h3 {
      margin: 16px 0 0;
      font-size: 22px;
    }
    .service-date { margin: 8px 0 0; }
    .service-location { margin: 8px 0 0; font-size: 14px; }
    .classic-shell { padding: 56px 40px 48px; }
    .classic-portrait { padding: 32px 0; }
    .services--classic {
      border-top: 1px solid rgba(255,255,255,0.1);
      padding-top: 48px;
    }
    .services--classic h2 {
      margin: 0;
      font-family: var(--display-font), serif;
      font-size: 36px;
      color: white;
    }
    .services--classic .services-intro {
      margin-top: 16px;
      color: #94a3b8;
    }
    .classic-service-grid {
      display: grid;
      gap: 32px;
      margin-top: 32px;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .classic-service-item {
      border-left: 4px solid var(--accent);
      padding-left: 24px;
    }
    .classic-service-item h3 {
      margin: 0;
      font-family: var(--display-font), serif;
      font-size: 30px;
      color: white;
    }
    .classic-service-item p {
      margin: 14px 0 0;
      color: #94a3b8;
    }
    .whimsical-grid {
      display: grid;
      gap: 32px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 16px 64px;
      grid-template-columns: minmax(0, 1.75fr) minmax(280px, 0.95fr);
    }
    .whimsical-side-card {
      border-left: 4px solid #ffd24b;
      border-radius: 26px;
      background: rgba(255,255,255,0.05);
      padding: 24px;
      backdrop-filter: blur(12px);
    }
    .whimsical-side-card h2 {
      margin: 0;
      color: #ffd24b;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.22em;
      text-transform: uppercase;
    }
    .whimsical-service-list { margin-top: 24px; }
    .whimsical-service-item + .whimsical-service-item { margin-top: 24px; }
    .whimsical-service-item .title {
      margin: 0;
      font-weight: 600;
      color: white;
    }
    .whimsical-service-item p {
      margin: 6px 0 0;
      color: #cbd5e1;
    }
    .whimsical-honor {
      margin-top: 24px;
      border-top: 1px solid rgba(255,255,255,0.08);
      padding-top: 24px;
    }
    .whimsical-honor .eyebrow {
      margin: 0;
      color: #87ceeb;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.24em;
      text-transform: uppercase;
    }
    .whimsical-honor p:last-child {
      margin: 12px 0 0;
      color: #cbd5e1;
    }
    .nature-grid {
      display: grid;
      gap: 40px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 40px 64px;
      grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
    }
    .nature-side-card {
      align-self: start;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 28px;
      background: rgba(15, 23, 42, 0.38);
      padding: 24px;
      backdrop-filter: blur(12px);
    }
    .nature-side-card .eyebrow,
    .footer-overline {
      margin: 0;
      color: #a8a29e;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.36em;
      text-transform: uppercase;
    }
    .nature-side-card p:last-child {
      margin: 16px 0 0;
      color: #cbd5e1;
    }
    .services--nature {
      margin: 0 40px 0;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 30px;
      background: rgba(15, 23, 42, 0.38);
      padding: 32px;
      backdrop-filter: blur(12px);
    }
    .services--nature .services-header h2 {
      display: inline-block;
      border-bottom: 1px solid rgba(127,188,136,0.35);
      padding-bottom: 8px;
      font-family: var(--body-font), sans-serif;
      font-size: 13px;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: #7fbc88;
    }
    .footer {
      text-align: center;
      border-top: 1px solid rgba(148,163,184,0.18);
      padding: 32px 24px 40px;
    }
    .footer--ethereal {
      background: rgba(248,250,252,0.7);
      color: #64748b;
    }
    .footer--classic,
    .footer--whimsical,
    .footer--nature {
      background: rgba(255,255,255,0.04);
      color: #cbd5e1;
      border-top-color: rgba(255,255,255,0.1);
    }
    .footer-title {
      margin: 0;
      font-family: var(--display-font), serif;
      font-size: 30px;
      font-style: italic;
      color: #1f2937;
    }
    .action-list {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
      margin-top: 20px;
    }
    .action-pill {
      display: inline-flex;
      align-items: center;
      border: 1px solid rgba(148,163,184,0.22);
      border-radius: 999px;
      padding: 10px 18px;
      background: rgba(255,255,255,0.7);
      color: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: default;
    }
    .footer--classic .action-pill,
    .footer--whimsical .action-pill,
    .footer--nature .action-pill {
      border-color: rgba(255,255,255,0.12);
      background: rgba(255,255,255,0.05);
      color: #f8fafc;
    }
    .backup-note {
      margin: 14px 0 0;
      font-size: 12px;
      opacity: 0.8;
    }
    .sparkles {
      display: flex;
      justify-content: center;
      gap: 16px;
      font-size: 20px;
    }
    .sparkles span:nth-child(1) { color: #ffd24b; }
    .sparkles span:nth-child(2) { color: #87ceeb; }
    .sparkles span:nth-child(3) { color: #fdba74; }
    .section-emoji { font-size: 24px; }
    @media (max-width: 960px) {
      .whimsical-grid,
      .nature-grid,
      .service-grid--nature,
      .service-grid--ethereal,
      .classic-service-grid {
        grid-template-columns: 1fr;
      }
      .nature-grid {
        padding-left: 24px;
        padding-right: 24px;
      }
      .services--nature {
        margin-left: 24px;
        margin-right: 24px;
      }
      .classic-shell {
        padding-left: 24px;
        padding-right: 24px;
      }
    }
    @media (max-width: 720px) {
      .page { padding: 16px 10px; }
      .portrait--ethereal { width: 224px; height: 224px; }
      .portrait--nature { width: 200px; height: 200px; }
      .hero--ethereal,
      .hero--whimsical,
      .hero--nature,
      .hero--classic {
        padding-left: 20px;
        padding-right: 20px;
      }
      .content--ethereal,
      .classic-shell,
      .services--ethereal,
      .services--nature {
        padding-left: 20px;
        padding-right: 20px;
      }
      .services--nature {
        margin-left: 16px;
        margin-right: 16px;
      }
    }
  `.trim();
}

export function renderMemorialHtml(snapshot: MemorialSnapshot) {
  const variant = getTemplateVariant(snapshot.templateId);
  const canonicalLink = snapshot.primaryUrl ? `<link rel="canonical" href="${escapeHtml(snapshot.primaryUrl)}" />` : "";
  const robots = snapshot.isBackup ? `<meta name="robots" content="noindex" />` : "";
  const memorialMarkup =
    variant === "classic"
      ? renderClassic(snapshot)
      : variant === "whimsical"
        ? renderWhimsical(snapshot)
        : variant === "nature"
          ? renderNature(snapshot)
          : renderEthereal(snapshot);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(snapshot.childName)} | Memorial</title>
    <meta name="description" content="${escapeHtml(getHeroQuote(snapshot) || `Memorial for ${snapshot.childName}`)}" />
    <meta property="og:title" content="${escapeHtml(snapshot.childName)} | Memorial" />
    <meta property="og:description" content="${escapeHtml(
      getHeroQuote(snapshot) || `In loving memory of ${snapshot.childName}`
    )}" />
    <meta property="og:image" content="./assets/og.png" />
    ${canonicalLink}
    ${robots}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <main class="page">
      <div class="frame">
        ${memorialMarkup}
      </div>
    </main>
  </body>
</html>`;
}
