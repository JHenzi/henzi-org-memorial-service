import type { CSSProperties, ReactNode } from "react";
import { cn, formatDateRange } from "@/lib/utils";
import { getMemorialTheme } from "@/lib/memorial/themes";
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
  const theme = getMemorialTheme(snapshot.templateId);
  const showActions = actions?.onShare || actions?.onExport || actions?.candleEnabled;
  const title = snapshot.displayName || snapshot.childName;
  const serviceItems = getServiceItems(snapshot);
  const remembrance = snapshot.shortRemembrance?.trim();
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
  const collageFrames = theme.heroLayout === "story";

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
        <article className="overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--surface)] shadow-card">
          <section
            className={cn(
              "border-b border-[var(--line)] px-6 py-10 sm:px-10",
              theme.heroLayout === "centered" && "bg-[linear-gradient(180deg,var(--surface)_0%,var(--surface-alt)_100%)]"
            )}
          >
            <div
              className={cn(
                "grid gap-8",
                theme.heroLayout === "split" && "md:grid-cols-[1.05fr_0.95fr] md:items-center",
                theme.heroLayout === "centered" && "mx-auto max-w-3xl justify-items-center text-center",
                theme.heroLayout === "story" && "md:grid-cols-[1fr_1fr] md:items-center"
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

              <div
                className={cn(
                  "flex",
                  theme.heroLayout === "centered" && "justify-center",
                  theme.heroLayout === "split" && "justify-center md:justify-end",
                  theme.heroLayout === "story" && "justify-center md:justify-end"
                )}
              >
                <div className={cn("relative", collageFrames && "min-h-[390px] w-[340px]")}>
                  {collageFrames ? (
                    <>
                      <PhotoFrame
                        alt={`${snapshot.childName} memorial portrait`}
                        className="absolute left-0 top-12 h-[220px] w-[170px] -rotate-6"
                        radius={shapeRadius}
                        src={snapshot.primaryImageUrl}
                        style={{ ...heroFrameStyle, backgroundColor: theme.surfaceAlt }}
                      />
                      <PhotoFrame
                        alt={`${snapshot.childName} memorial portrait`}
                        className="absolute right-0 top-0 h-[200px] w-[150px] rotate-6"
                        radius={shapeRadius}
                        src={snapshot.primaryImageUrl}
                        style={{ ...heroFrameStyle, backgroundColor: "white" }}
                      />
                      <PhotoFrame
                        alt={`${snapshot.childName} memorial portrait`}
                        className="absolute bottom-0 left-12 h-[260px] w-[210px] rotate-[3deg]"
                        radius={shapeRadius}
                        src={snapshot.primaryImageUrl}
                        style={{ ...heroFrameStyle, backgroundColor: "white" }}
                      />
                    </>
                  ) : (
                    <PhotoFrame
                      alt={`${snapshot.childName} memorial portrait`}
                      className="h-[360px] w-[320px]"
                      radius={shapeRadius}
                      src={snapshot.primaryImageUrl}
                      style={heroFrameStyle}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>

          {remembrance && theme.quoteStyle === "banner" ? (
            <section className="border-b border-[var(--line)] bg-[var(--accent-soft)]/65 px-6 py-6 sm:px-10">
              <QuoteBlock styleVariant="banner">{remembrance}</QuoteBlock>
            </section>
          ) : null}

          <section className="space-y-8 px-6 py-10 sm:px-10" style={{ fontFamily: "var(--body-font)" }}>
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
            <section className="border-t border-[var(--line)] bg-white/40 px-6 py-6 sm:px-10">
              <div className="flex flex-wrap items-center gap-3">
                {actions?.onShare && (
                  <button className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium">
                    Share memorial
                  </button>
                )}
                {actions?.onExport && snapshot.exportUrl && (
                  <a
                    className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium"
                    href={snapshot.exportUrl}
                  >
                    Export memorial
                  </a>
                )}
                <a
                  className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium"
                  href={snapshot.qrImageUrl}
                >
                  Download QR code
                </a>
                {actions?.candleEnabled && (
                  <div className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium">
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
