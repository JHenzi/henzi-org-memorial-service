import type { CSSProperties, ReactNode } from "react";
import { cn, formatDateRange } from "@/lib/utils";
import { resolveMemorialTheme } from "@/lib/memorial/themes";
import type { MemorialSnapshot } from "@/lib/types";

type Props = {
  snapshot: MemorialSnapshot;
  actions?: {
    onShare?: boolean;
    onExport?: boolean;
    candleEnabled?: boolean;
  };
};

type ServiceItem = {
  title: string;
  date?: string | null;
  location?: string | null;
};

export function MemorialTemplate({ snapshot, actions }: Props) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId);
  const showActions = actions?.onShare || actions?.onExport || actions?.candleEnabled;
  const title = snapshot.displayName || snapshot.childName;
  const serviceItems = getServiceItems(snapshot);
  const remembrance = snapshot.shortRemembrance?.trim();
  const hasPhoto = Boolean(snapshot.primaryImageUrl);
  const heroFrameStyle =
    theme.frameStyle === "double"
      ? {
          boxShadow: `0 0 0 10px ${theme.surfaceAlt}, 0 20px 44px rgba(40, 47, 60, 0.12)`
        }
      : theme.frameStyle === "shadowed"
        ? {
            boxShadow: "0 24px 50px rgba(40, 47, 60, 0.18)"
          }
        : {
            boxShadow: "0 18px 40px rgba(40, 47, 60, 0.08)"
          };
  const shapeRadius =
    theme.heroShape === "oval" ? "40% / 28%" : theme.heroShape === "rounded" ? "28px" : "20px";

  return (
    <main
      style={
        {
          "--bg": theme.background,
          "--surface": theme.surface,
          "--text": theme.text,
          "--muted": theme.mutedText,
          "--accent": theme.accent,
          "--accent-soft": theme.accentSoft,
          "--surface-alt": theme.surfaceAlt,
          "--line": theme.line,
          "--display-font": theme.displayFont,
          "--body-font": theme.bodyFont
        } as CSSProperties
      }
      className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.88),transparent_35%),var(--bg)] px-4 py-8 text-[var(--text)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <article className="relative overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--surface)] shadow-card">
          <MotifLayer style={theme.motifStyle} />
          <section
            className={cn(
              "relative border-b border-[var(--line)] px-6 py-10 sm:px-10",
              theme.heroLayout === "centered" && "bg-[linear-gradient(180deg,var(--surface)_0%,var(--surface-alt)_100%)]"
            )}
          >
            <div
              className={cn(
                "grid gap-8",
                theme.heroLayout === "split" && hasPhoto && "md:grid-cols-[1.05fr_0.95fr] md:items-center",
                theme.heroLayout === "centered" && "mx-auto max-w-3xl justify-items-center text-center",
                theme.heroLayout === "story" && hasPhoto && "md:grid-cols-[1fr_1fr] md:items-center"
              )}
            >
              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">In Loving Memory</p>
                <div className="space-y-3">
                  <h1
                    className={cn(
                      "leading-none sm:text-5xl",
                      theme.heroLayout === "centered" ? "text-5xl sm:text-6xl" : "text-4xl"
                    )}
                    style={{ fontFamily: "var(--display-font)" }}
                  >
                    {title}
                  </h1>
                  {snapshot.displayName && <p className="text-lg text-[var(--muted)]">{snapshot.childName}</p>}
                  <p className="text-lg text-[var(--muted)]">
                    {formatDateRange(snapshot.birthDate, snapshot.deathDate)}
                  </p>
                </div>

                {remembrance && theme.quoteStyle === "hero" ? (
                  <QuoteBlock styleVariant="hero">{remembrance}</QuoteBlock>
                ) : null}
                {remembrance && theme.quoteStyle === "quiet" ? (
                  <QuoteBlock styleVariant="quiet">{remembrance}</QuoteBlock>
                ) : null}

                <p className="text-sm text-[var(--muted)]">{theme.motif}</p>
              </div>

              {hasPhoto ? (
                <div
                  className={cn(
                    "flex",
                    theme.heroLayout === "centered" && "justify-center",
                    theme.heroLayout === "split" && "justify-center md:justify-end",
                    theme.heroLayout === "story" && "justify-center md:justify-end"
                  )}
                >
                  <div className="relative">
                    <PhotoFrame
                      alt={`${snapshot.childName} memorial portrait`}
                      className={cn(
                        "h-[360px] w-[320px]",
                        theme.heroLayout === "story" && "rotate-[2deg]"
                      )}
                      radius={shapeRadius}
                      src={snapshot.primaryImageUrl || ""}
                      style={heroFrameStyle}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </section>

          {remembrance && theme.quoteStyle === "banner" ? (
            <section className="relative border-b border-[var(--line)] bg-[var(--accent-soft)]/65 px-6 py-6 sm:px-10">
              <QuoteBlock styleVariant="banner">{remembrance}</QuoteBlock>
            </section>
          ) : null}

          <section className="relative space-y-8 px-6 py-10 sm:px-10" style={{ fontFamily: "var(--body-font)" }}>
            <ContentBlock styleVariant={theme.sectionStyle} title="Remembering">
              <RichTextBlock content={snapshot.obituaryBody} />
            </ContentBlock>

            {snapshot.favoriteThings && (
              <ContentBlock styleVariant={theme.sectionStyle} title="Favorite Things">
                <RichTextBlock content={snapshot.favoriteThings} />
              </ContentBlock>
            )}

            {snapshot.familyMessage && (
              <ContentBlock styleVariant={theme.sectionStyle} title="Family and Loved Ones">
                <RichTextBlock content={snapshot.familyMessage} />
              </ContentBlock>
            )}

            {(snapshot.serviceDetails || serviceItems.length > 0) && (
              <ContentBlock styleVariant={theme.sectionStyle} title="Services And Gathering">
                <div className="space-y-5">
                  {snapshot.serviceDetails ? <RichTextBlock content={snapshot.serviceDetails} /> : null}
                  {serviceItems.length > 0 ? (
                    <ServiceGrid items={serviceItems} layout={theme.serviceLayout} />
                  ) : null}
                </div>
              </ContentBlock>
            )}

            {snapshot.charityInstructions && (
              <ContentBlock styleVariant={theme.sectionStyle} title="Ways to Honor">
                <RichTextBlock content={snapshot.charityInstructions} />
              </ContentBlock>
            )}
          </section>

          {showActions && (
            <section
              className={cn(
                "relative border-t border-[var(--line)] px-6 py-6 sm:px-10",
                theme.appearance === "dark" ? "bg-white/5" : "bg-white/40"
              )}
            >
              <div className="flex flex-wrap items-center gap-3">
                {actions?.onShare && (
                  <button className="rounded-full border border-[var(--line)] bg-[var(--surface)]/70 px-4 py-2 text-sm font-medium">
                    Share memorial
                  </button>
                )}
                {actions?.onExport && snapshot.exportUrl && (
                  <a
                    className="rounded-full border border-[var(--line)] bg-[var(--surface)]/70 px-4 py-2 text-sm font-medium"
                    href={snapshot.exportUrl}
                  >
                    Export memorial
                  </a>
                )}
                <a
                  className="rounded-full border border-[var(--line)] bg-[var(--surface)]/70 px-4 py-2 text-sm font-medium"
                  href={snapshot.qrImageUrl}
                >
                  Download QR code
                </a>
                {actions?.candleEnabled && (
                  <div className="rounded-full border border-[var(--line)] bg-[var(--surface)]/70 px-4 py-2 text-sm font-medium">
                    Light a candle · {snapshot.candleCount ?? 0}
                  </div>
                )}
              </div>
              {snapshot.isBackup && (
                <p className="mt-3 text-xs text-[var(--muted)]">
                  Backup memorial page. The primary memorial remains the canonical version.
                </p>
              )}
            </section>
          )}
        </article>
      </div>
    </main>
  );
}

function MotifLayer({ style }: { style: ReturnType<typeof resolveMemorialTheme>["motifStyle"] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-0 top-0 text-[var(--accent)]/20">{renderMotif(style, "left")}</div>
      <div className="absolute bottom-0 right-0 text-[var(--accent)]/15">{renderMotif(style, "right")}</div>
    </div>
  );
}

function renderMotif(style: ReturnType<typeof resolveMemorialTheme>["motifStyle"], side: "left" | "right") {
  const position = side === "left" ? "origin-top-left" : "origin-bottom-right";
  const transform = side === "left" ? "" : "-scale-x-100";

  switch (style) {
    case "botanical":
      return (
        <svg className={cn("h-40 w-40", position, transform)} fill="none" viewBox="0 0 160 160">
          <path d="M20 138c31-14 41-42 43-86 19 10 34 32 37 60 12-10 17-27 17-50 17 18 21 45 11 72" stroke="currentColor" strokeWidth="2.5" />
          <path d="M62 53c10 18 17 40 18 66M97 78c6 11 10 24 12 39" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
        </svg>
      );
    case "stars":
      return (
        <svg className={cn("h-40 w-40", position, transform)} fill="none" viewBox="0 0 160 160">
          <path d="M45 24l4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" fill="currentColor" />
          <path d="M101 18l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="currentColor" />
          <path d="M117 67l4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" fill="currentColor" />
        </svg>
      );
    case "clouds":
      return (
        <svg className={cn("h-36 w-44", position, transform)} fill="none" viewBox="0 0 176 140">
          <path d="M40 92c0-15 13-27 29-27 5 0 10 1 14 4 5-13 18-22 33-22 20 0 37 16 37 36 0 3 0 5-1 7" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
          <path d="M23 104h118" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
        </svg>
      );
    case "moon":
      return (
        <svg className={cn("h-40 w-44", position, transform)} fill="none" viewBox="0 0 176 160">
          <path d="M95 32c-24 9-39 34-36 60 3 22 19 42 40 49-8 3-16 4-24 3-33-4-57-34-53-66 4-33 34-57 67-53 2 0 4 1 6 1Z" fill="currentColor" opacity="0.65" />
          <path d="M126 34l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8ZM144 73l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="currentColor" />
        </svg>
      );
    case "kites":
      return (
        <svg className={cn("h-44 w-44", position, transform)} fill="none" viewBox="0 0 176 176">
          <path d="M40 36 68 18l18 27-27 17-19-26ZM103 63l26-16 18 28-27 16-17-28Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
          <path d="M54 62c6 16 7 28 3 38M119 91c6 15 7 29 2 42" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
          <path d="m51 104 8 7-10 8m8 6 10 8-10 8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      );
    case "petals":
      return (
        <svg className={cn("h-40 w-40", position, transform)} fill="currentColor" viewBox="0 0 160 160">
          <path d="M58 56c0-15 9-28 22-35 13 7 22 20 22 35-13 2-26 2-44 0Z" opacity="0.6" />
          <path d="M92 56c14-5 29-2 40 8-2 15-10 28-23 37-9-10-15-21-17-45Z" opacity="0.5" />
          <path d="M49 65c-13-5-28-2-39 7 2 15 10 29 23 37 9-10 15-21 16-44Z" opacity="0.5" />
          <circle cx="80" cy="80" r="11" />
        </svg>
      );
    case "hearts":
      return (
        <svg className={cn("h-40 w-40", position, transform)} fill="currentColor" viewBox="0 0 160 160">
          <path d="M38 48c0-11 9-20 20-20 7 0 13 4 17 9 4-5 10-9 17-9 11 0 20 9 20 20 0 25-37 42-37 42S38 73 38 48Z" opacity="0.7" />
          <path d="M84 92c0-8 6-14 14-14 5 0 9 2 12 6 3-4 7-6 12-6 8 0 14 6 14 14 0 18-26 30-26 30S84 110 84 92Z" opacity="0.45" />
        </svg>
      );
    case "ribbons":
      return (
        <svg className={cn("h-40 w-44", position, transform)} fill="none" viewBox="0 0 176 160">
          <path d="M18 58c28-27 58-34 88-21 14 6 28 8 52 4" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
          <path d="M12 94c32-21 61-24 86-10 16 9 33 12 57 10" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
        </svg>
      );
    default:
      return null;
  }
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

function PhotoFrame({
  alt,
  className,
  radius,
  src,
  style
}: {
  alt: string;
  className: string;
  radius: string;
  src: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cn("overflow-hidden border border-[var(--line)] bg-white", className)}
      style={{ borderRadius: radius, ...style }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt} className="h-full w-full object-cover" src={src} />
    </div>
  );
}

function QuoteBlock({
  children,
  styleVariant
}: {
  children: ReactNode;
  styleVariant: "hero" | "banner" | "quiet";
}) {
  return (
    <div
      className={cn(
        styleVariant === "hero" &&
          "max-w-2xl rounded-[26px] border border-[var(--line)] bg-[var(--surface-alt)] px-5 py-4 text-lg italic text-[var(--text)] shadow-sm",
        styleVariant === "banner" &&
          "mx-auto max-w-3xl text-center text-xl italic text-[var(--text)] sm:text-2xl",
        styleVariant === "quiet" && "max-w-2xl text-lg italic text-[var(--muted)]"
      )}
    >
      {children}
    </div>
  );
}

function ContentBlock({
  title,
  children,
  styleVariant
}: {
  title: string;
  children: ReactNode;
  styleVariant: "plain" | "cards" | "tinted";
}) {
  return (
    <section
      className={cn(
        "grid gap-4 md:grid-cols-[220px_1fr] md:gap-8",
        styleVariant === "cards" && "rounded-[24px] border border-[var(--line)] bg-[var(--surface-alt)] p-5",
        styleVariant === "tinted" && "rounded-[24px] bg-[var(--accent-soft)]/55 p-5"
      )}
    >
      <h2 className="text-xl text-[var(--text)]" style={{ fontFamily: "var(--display-font)" }}>
        {title}
      </h2>
      <div className="space-y-4 text-[17px] leading-8 text-[var(--text)]">{children}</div>
    </section>
  );
}

function ServiceGrid({
  items,
  layout
}: {
  items: ServiceItem[];
  layout: "grid" | "rails" | "stack";
}) {
  return (
    <div
      className={cn(
        "gap-4",
        layout === "grid" && "grid md:grid-cols-2",
        layout === "stack" && "grid",
        layout === "rails" && "grid gap-5"
      )}
    >
      {items.map((item) => (
        <div
          key={`${item.title}-${item.date}-${item.location}`}
          className={cn(
            "rounded-[22px] border border-[var(--line)] bg-white/70 p-5",
            layout === "rails" && "border-l-[5px] bg-[var(--surface-alt)]"
          )}
        >
          <p className="text-lg font-semibold text-[var(--text)]">{item.title}</p>
          {item.date ? <p className="mt-2 text-sm text-[var(--muted)]">{item.date}</p> : null}
          {item.location ? <p className="mt-1 text-sm text-[var(--muted)]">{item.location}</p> : null}
        </div>
      ))}
    </div>
  );
}

function RichTextBlock({ content }: { content: string }) {
  return (
    <>
      {content.split(/\n{2,}/).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </>
  );
}
