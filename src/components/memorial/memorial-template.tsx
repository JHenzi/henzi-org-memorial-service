import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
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

type Props = {
  snapshot: MemorialSnapshot;
  actions?: {
    onShare?: boolean;
    onExport?: boolean;
    candleEnabled?: boolean;
  };
};

export function MemorialTemplate({ snapshot, actions }: Props) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId, snapshot.motifStyleId);
  const variant = getTemplateVariant(snapshot.templateId);

  switch (variant) {
    case "classic":
      return <ClassicMemorial actions={actions} snapshot={snapshot} />;
    case "whimsical":
      return <WhimsicalMemorial actions={actions} snapshot={snapshot} />;
    case "nature":
      return <NatureMemorial actions={actions} snapshot={snapshot} />;
    case "ethereal":
    default:
      return <EtherealMemorial actions={actions} snapshot={snapshot} />;
  }
}

function EtherealMemorial({ snapshot, actions }: Props) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId, snapshot.motifStyleId);
  const sections = getMemorialSections(snapshot, "ethereal");
  const serviceItems = getServiceItems(snapshot);
  const quote = getHeroQuote(snapshot);

  return (
    <main
      className="min-h-screen px-4 py-8 text-slate-800 sm:px-6"
      style={{
        background:
          "radial-gradient(circle at top, rgba(255,255,255,0.92), rgba(255,255,255,0) 38%), linear-gradient(180deg, #fcfaf7 0%, #f4efe9 100%)"
      }}
    >
      <article className="relative mx-auto overflow-hidden rounded-[36px] border border-slate-200/80 bg-white shadow-[0_30px_80px_rgba(31,42,56,0.12)]">
        <header className="relative overflow-hidden px-6 pb-16 pt-14 text-center sm:px-10 sm:pt-16">
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white/70 to-transparent" />
          <div className="relative mx-auto max-w-4xl">
            <PortraitHero imageClassName="h-56 w-56 rounded-full border-[10px] border-white shadow-[0_30px_70px_rgba(31,42,56,0.14)] sm:h-72 sm:w-72" snapshot={snapshot} tone="ethereal" />
            <h1 className="mt-10 font-display text-4xl italic leading-tight text-slate-900 sm:text-6xl">
              {getDisplayTitle(snapshot)}
            </h1>
            {snapshot.displayName ? <p className="mt-3 text-lg text-slate-500">{snapshot.childName}</p> : null}
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.26em]" style={{ color: theme.accent }}>
              {getDateLine(snapshot)}
            </p>
            <div className="mx-auto mt-4 h-px w-24 bg-slate-200" />
            {quote ? (
              <p className="mx-auto mt-6 max-w-2xl font-display text-xl italic leading-relaxed text-slate-500 sm:text-2xl">
                {quote}
              </p>
            ) : null}
          </div>
        </header>

        <section className="mx-auto max-w-3xl px-6 pb-16 sm:px-10">
          {sections.map((section) => (
            <StorySection
              key={section.key}
              emoji={section.emoji}
              title={section.title}
              variant="ethereal"
            >
              {splitParagraphs(section.content).map((paragraph) => (
                <p key={paragraph} className="text-lg leading-8 text-slate-600">
                  {paragraph}
                </p>
              ))}
            </StorySection>
          ))}
        </section>

        {(snapshot.serviceDetails || serviceItems.length > 0) && (
          <section className="border-y border-slate-200/70 bg-white/70 px-6 py-16 sm:px-10">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <h2 className="font-display text-3xl text-slate-900">{getServiceHeading("ethereal")}</h2>
                {getServiceSubheading("ethereal") ? (
                  <p className="mt-2 italic text-slate-500">{getServiceSubheading("ethereal")}</p>
                ) : null}
                {snapshot.serviceDetails ? (
                  <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">{snapshot.serviceDetails}</p>
                ) : null}
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {serviceItems.map((item, index) => (
                  <ServiceCard
                    key={`${item.title}-${index}`}
                    icon={index === 0 ? "calendar" : "wing"}
                    item={item}
                    variant="ethereal"
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        <FooterArea actions={actions} snapshot={snapshot} variant="ethereal">
          <p className="font-display text-2xl italic text-slate-800">Rest peacefully</p>
          <div className="mx-auto mt-6 h-px w-16 bg-slate-200" />
        </FooterArea>
      </article>
    </main>
  );
}

function ClassicMemorial({ snapshot, actions }: Props) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId, snapshot.motifStyleId);
  const sections = getMemorialSections(snapshot, "classic");
  const serviceItems = getServiceItems(snapshot);
  const quote = getHeroQuote(snapshot);

  return (
    <main className="min-h-screen bg-[#121212] px-4 py-8 text-slate-100 sm:px-6">
      <article className="relative mx-auto max-w-[860px] overflow-hidden rounded-[24px] border border-white/10 bg-[#16171a] shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
        <div className="px-6 py-14 sm:px-10 sm:py-16">
          <header className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.36em]" style={{ color: theme.accent }}>
              In Loving Memory
            </p>
            <h1 className="mt-5 font-display text-5xl italic leading-none text-white sm:text-6xl">
              {getDisplayTitle(snapshot)}
            </h1>
            {snapshot.displayName ? <p className="mt-3 text-lg italic text-slate-400">{snapshot.childName}</p> : null}
            <p className="mt-4 text-xl font-light italic text-slate-400">{getDateLine(snapshot)}</p>
          </header>

          {snapshot.primaryImageUrl ? (
            <section className="py-8 text-center">
              <div className="inline-block rounded-2xl border border-white/10 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={`${snapshot.childName} memorial portrait`}
                  className="max-w-full rounded-[10px] grayscale transition duration-700 hover:grayscale-0 sm:w-[420px]"
                  src={snapshot.primaryImageUrl}
                />
              </div>
            </section>
          ) : (
            <section className="py-10 text-center">
              <PortraitHero
                imageClassName="h-44 w-44 rounded-full border border-white/10 bg-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
                snapshot={snapshot}
                tone="classic"
              />
            </section>
          )}

          {quote ? (
            <p className="mx-auto mb-10 max-w-2xl text-center font-display text-2xl italic leading-relaxed text-slate-300">
              {quote}
            </p>
          ) : null}

          {sections.map((section, index) => (
            <div key={section.key} className={cn(index > 0 && "mt-12 border-t border-white/10 pt-12")}>
              <StorySection title={section.title} variant="classic">
                {splitParagraphs(section.content).map((paragraph) => (
                  <p key={paragraph} className="text-lg font-light leading-8 text-slate-300">
                    {paragraph}
                  </p>
                ))}
              </StorySection>
            </div>
          ))}

          {serviceItems.length > 0 && (
            <section className="mt-12 border-t border-white/10 pt-12">
              <h2 className="font-display text-3xl text-white">{getServiceHeading("classic")}</h2>
              {snapshot.serviceDetails ? <p className="mt-4 leading-7 text-slate-400">{snapshot.serviceDetails}</p> : null}
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                {serviceItems.map((item, index) => (
                  <div key={`${item.title}-${index}`} className="border-l-4 pl-6" style={{ borderColor: theme.accent }}>
                    <h3 className="font-display text-2xl text-white">{item.title}</h3>
                    {item.date ? (
                      <p className="mt-4 text-slate-400">
                        <span className="font-semibold text-slate-200">Date:</span> {item.date}
                      </p>
                    ) : null}
                    {item.location ? <p className="mt-2 text-slate-400">{item.location}</p> : null}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <FooterArea actions={actions} snapshot={snapshot} variant="classic">
          <p className="text-sm text-slate-400">
            {snapshot.charityInstructions || "Thank you for honoring this precious life with love and remembrance."}
          </p>
        </FooterArea>
      </article>
    </main>
  );
}

function WhimsicalMemorial({ snapshot, actions }: Props) {
  const sections = getMemorialSections(snapshot, "whimsical");
  const serviceItems = getServiceItems(snapshot);
  const quote = getHeroQuote(snapshot);

  return (
    <main
      className="min-h-screen px-4 py-8 text-slate-100 sm:px-6"
      style={{
        background:
          "radial-gradient(circle at top left, rgba(255,210,75,0.08), transparent 30%), radial-gradient(circle at bottom right, rgba(135,206,235,0.08), transparent 28%), #0f172a"
      }}
    >
      <article className="relative mx-auto overflow-hidden rounded-[34px] border border-white/10 bg-[#111b30] shadow-[0_30px_90px_rgba(7,11,22,0.55)]">
        <header className="relative overflow-hidden px-6 pb-16 pt-14 text-center sm:px-10 sm:pt-16">
          <div className="relative z-10 mx-auto max-w-4xl">
            <div
              className="mx-auto inline-flex rounded-full p-1"
              style={{ background: "linear-gradient(135deg, #ffd24b 0%, #197fe6 50%, #87ceeb 100%)" }}
            >
              <PortraitHero
                imageClassName="h-32 w-32 rounded-full border-4 border-[#111b30] sm:h-48 sm:w-48"
                snapshot={snapshot}
                tone="whimsical"
              />
            </div>
            <h1 className="mt-6 font-display text-4xl font-semibold text-white sm:text-6xl">
              {getDisplayTitle(snapshot)}
            </h1>
            <p className="mt-3 text-xl font-medium text-sky-300">{getDateLine(snapshot)}</p>
            {quote ? <p className="mt-3 italic text-slate-300">{quote}</p> : null}
          </div>
        </header>

        <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[1.75fr_0.95fr]">
          <section className="space-y-8">
            {sections.map((section) => (
              <StorySection key={section.key} emoji={section.emoji} title={section.title} variant="whimsical">
                {splitParagraphs(section.content).map((paragraph) => (
                  <p key={paragraph} className="text-lg leading-8 text-slate-300">
                    {paragraph}
                  </p>
                ))}
              </StorySection>
            ))}
          </section>

          <aside className="space-y-6">
            {(snapshot.serviceDetails || serviceItems.length > 0) && (
              <div className="rounded-[26px] border-l-4 border-[#ffd24b] bg-white/5 p-6 backdrop-blur-md">
                <h2 className="text-lg font-bold uppercase tracking-[0.22em] text-[#ffd24b]">
                  {getServiceHeading("whimsical")}
                </h2>
                {snapshot.serviceDetails ? <p className="mt-4 leading-7 text-slate-300">{snapshot.serviceDetails}</p> : null}
                <div className="mt-6 space-y-6 text-slate-300">
                  {serviceItems.map((item, index) => (
                    <div key={`${item.title}-${index}`}>
                      <p className="font-semibold text-white">{item.title}</p>
                      {item.date ? <p className="mt-1">{item.date}</p> : null}
                      {item.location ? <p className="mt-1">{item.location}</p> : null}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {snapshot.charityInstructions ? (
              <div className="rounded-[26px] border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Ways to Honor</p>
                <p className="mt-4 leading-7 text-slate-300">{snapshot.charityInstructions}</p>
              </div>
            ) : null}
          </aside>
        </div>

        <FooterArea actions={actions} snapshot={snapshot} variant="whimsical">
          <div className="flex justify-center gap-4 text-lg">
            <span className="text-[#ffd24b]">✦</span>
            <span className="text-sky-300">✦</span>
            <span className="text-orange-300">✦</span>
          </div>
        </FooterArea>
      </article>
    </main>
  );
}

function NatureMemorial({ snapshot, actions }: Props) {
  const theme = resolveMemorialTheme(snapshot.templateId, snapshot.colorPaletteId, snapshot.motifStyleId);
  const sections = getMemorialSections(snapshot, "nature");
  const serviceItems = getServiceItems(snapshot);
  const quote = getHeroQuote(snapshot);

  return (
    <main
      className="min-h-screen px-4 py-8 text-slate-100 sm:px-6"
      style={{
        background:
          "linear-gradient(rgba(15,23,42,0.88), rgba(15,23,42,0.96)), radial-gradient(circle at top, rgba(127,188,136,0.16), transparent 36%), #102031"
      }}
    >
      <article className="relative mx-auto overflow-hidden rounded-[34px] border border-white/10 bg-[#142638] shadow-[0_30px_90px_rgba(0,0,0,0.48)]">
        <header className="mx-auto max-w-4xl px-6 pb-16 pt-12 text-center sm:px-10 sm:pt-14">
          <div className="relative mb-8 inline-block">
            <PortraitHero
              imageClassName="h-48 w-48 rounded-full border-4 p-2 sm:h-64 sm:w-64"
              snapshot={snapshot}
              tone="nature"
              wrapperStyle={{ borderColor: "rgba(127,188,136,0.35)" }}
            />
            <div className="absolute -bottom-2 -right-2 rounded-full px-4 py-3 text-white shadow-lg" style={{ backgroundColor: "#4b5e4c" }}>
              🌿
            </div>
          </div>
          <h1 className="font-display text-4xl font-light text-white sm:text-6xl">{getDisplayTitle(snapshot)}</h1>
          {quote ? <p className="mx-auto mt-4 max-w-2xl text-xl italic text-[#a8a29e]">{quote}</p> : null}
          <p className="mt-5 text-lg text-slate-400">{getDateLine(snapshot)}</p>
        </header>

        <div className="mx-auto max-w-6xl space-y-20 px-6 pb-16 sm:px-10">
          <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="space-y-8">
              {sections.filter((section) => section.key !== "honor").map((section) => (
                <StorySection key={section.key} emoji={section.emoji} title={section.title} variant="nature">
                  {splitParagraphs(section.content).map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-8 text-slate-300">
                      {paragraph}
                    </p>
                  ))}
                </StorySection>
              ))}
            </div>

            {snapshot.charityInstructions ? (
              <div className="rounded-[28px] border border-white/10 bg-slate-800/40 p-6 backdrop-blur-md">
                <p className="text-sm font-semibold uppercase tracking-[0.24em]" style={{ color: theme.accent }}>
                  Ways to Honor
                </p>
                <p className="mt-4 leading-7 text-slate-300">{snapshot.charityInstructions}</p>
              </div>
            ) : (
              <div className="rounded-[28px] border border-white/10 bg-slate-800/30 p-6 backdrop-blur-md">
                <p className="text-sm font-semibold uppercase tracking-[0.24em]" style={{ color: theme.accent }}>
                  Forever in our hearts
                </p>
                <p className="mt-4 leading-7 text-slate-300">
                  A memorial page that feels rooted, peaceful, and full of care.
                </p>
              </div>
            )}
          </section>

          {(snapshot.serviceDetails || serviceItems.length > 0) && (
            <section className="rounded-[30px] border border-white/10 bg-slate-800/40 p-8 backdrop-blur-md md:p-12">
              <div className="text-center">
                <h2 className="inline-block border-b pb-2 font-body text-sm uppercase tracking-[0.28em]" style={{ borderColor: "rgba(127,188,136,0.35)", color: theme.accent }}>
                  {getServiceHeading("nature")}
                </h2>
                {getServiceSubheading("nature") ? <p className="mt-3 text-slate-400">{getServiceSubheading("nature")}</p> : null}
                {snapshot.serviceDetails ? <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-300">{snapshot.serviceDetails}</p> : null}
              </div>
              <div className={cn("mt-10 grid gap-6", snapshot.charityInstructions ? "md:grid-cols-3" : "md:grid-cols-2")}>
                {serviceItems.map((item, index) => (
                  <ServiceCard key={`${item.title}-${index}`} icon={index === 0 ? "calendar" : "pin"} item={item} variant="nature" />
                ))}
                {snapshot.charityInstructions ? (
                  <div className="rounded-[22px] border border-white/10 bg-white/5 p-6 text-center transition hover:bg-white/10">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-lg" style={{ backgroundColor: "rgba(127,188,136,0.2)", color: theme.accent }}>
                      ♡
                    </div>
                    <h3 className="mt-4 text-xl font-medium text-white">Tribute Gifts</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{snapshot.charityInstructions}</p>
                  </div>
                ) : null}
              </div>
            </section>
          )}
        </div>

        <FooterArea actions={actions} snapshot={snapshot} variant="nature">
          <p className="text-xs uppercase tracking-[0.36em] text-[#a8a29e]">Forever in our hearts</p>
        </FooterArea>
      </article>
    </main>
  );
}

function StorySection({
  title,
  emoji,
  children,
  variant
}: {
  title: string;
  emoji?: string;
  children: ReactNode;
  variant: "ethereal" | "classic" | "whimsical" | "nature";
}) {
  const className =
    variant === "classic"
      ? "space-y-6"
      : variant === "whimsical"
        ? "rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-md"
        : variant === "nature"
          ? "space-y-6"
          : "mb-16 text-center md:text-left";

  return (
    <section className={className}>
      <h2
        className={cn(
          "font-display text-3xl",
          variant === "ethereal" && "mb-8 border-b border-slate-200 pb-4 text-center text-slate-800 md:inline-block md:text-left",
          variant === "classic" && "text-white",
          variant === "whimsical" && "mb-6 flex items-center gap-3 text-white",
          variant === "nature" && "mb-6 inline-flex items-center gap-3 border-b border-emerald-400/25 pb-3 font-light uppercase tracking-[0.2em] text-emerald-300"
        )}
      >
        {emoji ? <span className="text-2xl">{emoji}</span> : null}
        <span>{title}</span>
      </h2>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

function ServiceCard({
  item,
  variant,
  icon
}: {
  item: { title: string; date?: string | null; location?: string | null };
  variant: "ethereal" | "nature";
  icon: "calendar" | "wing" | "pin";
}) {
  return (
    <div
      className={cn(
        "rounded-[22px] p-8",
        variant === "ethereal"
          ? "border border-slate-100 bg-white text-center shadow-sm"
          : "border border-white/10 bg-white/5 text-center transition hover:bg-white/10"
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-12 w-12 items-center justify-center rounded-full",
          variant === "ethereal" ? "bg-brandBlue/5 text-brandBlue" : "text-emerald-300"
        )}
        style={variant === "nature" ? { backgroundColor: "rgba(127,188,136,0.2)" } : undefined}
      >
        <ServiceIcon kind={icon} />
      </div>
      <h3 className={cn("mt-4 font-semibold", variant === "ethereal" ? "text-slate-900" : "text-xl font-medium text-white")}>
        {item.title}
      </h3>
      {item.date ? (
        <p className={cn("mt-2", variant === "ethereal" ? "text-slate-600" : "text-sm text-[#a8a29e]")}>{item.date}</p>
      ) : null}
      {item.location ? (
        <p className={cn("mt-2", variant === "ethereal" ? "text-sm italic text-slate-500" : "text-sm text-slate-400")}>
          {item.location}
        </p>
      ) : null}
    </div>
  );
}

function ServiceIcon({ kind }: { kind: "calendar" | "wing" | "pin" }) {
  if (kind === "wing") {
    return (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M12 21 3.772 11.096A17.95 17.95 0 0 1 12 3v18Z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === "pin") {
    return (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M17.657 16.657 13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0Z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

function PortraitHero({
  snapshot,
  imageClassName,
  tone,
  wrapperStyle
}: {
  snapshot: MemorialSnapshot;
  imageClassName: string;
  tone: "ethereal" | "classic" | "whimsical" | "nature";
  wrapperStyle?: React.CSSProperties;
}) {
  if (snapshot.primaryImageUrl) {
    return (
      <div className="inline-block" style={wrapperStyle}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={`${snapshot.childName} memorial portrait`} className={cn("object-cover", imageClassName)} src={snapshot.primaryImageUrl} />
      </div>
    );
  }

  const bg =
    tone === "classic"
      ? "from-white/10 to-white/5 text-white"
      : tone === "whimsical"
        ? "from-yellow-300/30 to-sky-300/25 text-white"
        : tone === "nature"
          ? "from-emerald-300/25 to-slate-500/20 text-white"
          : "from-brandBlue/10 to-brandGold/10 text-slate-700";

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center bg-gradient-to-br font-display text-5xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]",
        imageClassName,
        bg
      )}
      style={wrapperStyle}
    >
      {getInitials(getDisplayTitle(snapshot))}
    </div>
  );
}

function FooterArea({
  snapshot,
  actions,
  children,
  variant
}: {
  snapshot: MemorialSnapshot;
  actions?: Props["actions"];
  children?: ReactNode;
  variant: "ethereal" | "classic" | "whimsical" | "nature";
}) {
  const isDark = variant === "classic" || variant === "whimsical" || variant === "nature";

  return (
    <footer
      className={cn(
        "border-t px-6 py-10 text-center sm:px-10",
        isDark ? "border-white/10 bg-white/5 text-slate-400" : "border-slate-200 bg-slate-50/80 text-slate-500"
      )}
    >
      {children}
      <div className={children ? "mt-6" : ""}>
        <MemorialActions actions={actions} snapshot={snapshot} variant={variant} />
      </div>
      {snapshot.isBackup ? (
        <p className="mt-4 text-xs opacity-80">Backup memorial page. The primary memorial remains the canonical version.</p>
      ) : null}
    </footer>
  );
}

function MemorialActions({
  snapshot,
  actions,
  variant
}: {
  snapshot: MemorialSnapshot;
  actions?: Props["actions"];
  variant: "ethereal" | "classic" | "whimsical" | "nature";
}) {
  const pillClass = cn(
    "inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium",
    variant === "ethereal"
      ? "border-slate-200 bg-white text-slate-700"
      : "border-white/10 bg-white/5 text-slate-100"
  );

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {actions?.onShare ? <button className={pillClass}>Share memorial</button> : null}
      {actions?.onExport && snapshot.exportUrl ? (
        <a className={pillClass} href={snapshot.exportUrl}>
          Export memorial
        </a>
      ) : null}
      <a className={pillClass} href={snapshot.qrImageUrl}>
        Download QR code
      </a>
      {actions?.candleEnabled && !snapshot.isBackup ? (
        <div className={pillClass}>Light a candle · {snapshot.candleCount ?? 0}</div>
      ) : null}
    </div>
  );
}
