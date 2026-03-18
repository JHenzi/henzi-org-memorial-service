import Link from "next/link";
import { Heart, ShieldCheck, Sparkles, Share2 } from "lucide-react";
import { AppBrand } from "@/components/app-brand";

const highlights = [
  {
    title: "Low-friction submission",
    body: "One guided form for the obituary, photo, and template choice."
  },
  {
    title: "Moderated before publication",
    body: "Every memorial stays private until an admin approves it."
  },
  {
    title: "Resilient publishing",
    body: "Published to the primary site, mirrored to GitHub Pages, and exportable for families."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <section className="grid gap-10 rounded-[36px] border border-line bg-[rgba(255,250,245,0.82)] p-8 shadow-card backdrop-blur md:grid-cols-[1.3fr_0.9fr] md:p-12">
          <div className="space-y-6">
            <AppBrand
              className="max-w-xl"
              subtitle="A gentle obituary and memorial publishing service for children."
            />
            <div className="space-y-4">
              <h1 className="max-w-3xl font-display text-5xl leading-none text-stone-800 sm:text-6xl">
                Gentle obituary pages for children, built to last.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-stone-600">
                Families can submit a memorial with care, moderators can review privately, and approved pages
                publish as lightweight memorials that can be shared, mirrored, and exported.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                className="rounded-full bg-stone-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-700"
                href="/submit"
              >
                Start a memorial
              </Link>
              <Link
                className="rounded-full border border-line px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-white"
                href="/admin/login"
              >
                Admin sign in
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-line bg-white/70 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">Built for care</p>
            <div className="mt-6 space-y-5">
              <Feature icon={Heart} title="Family-first writing support" body="Prompt chips and thoughtful defaults reduce pressure during a difficult day." />
              <Feature icon={Sparkles} title="Keepsake-style templates" body="A small, well-curated set of obituary themes keeps decisions manageable." />
              <Feature icon={ShieldCheck} title="Safety before visibility" body="Moderation, rate limits, and Turnstile help keep memorials protected." />
              <Feature icon={Share2} title="Shareable and portable" body="Each memorial gets a QR code, backup site, and downloadable export archive." />
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="rounded-[24px] border border-line bg-white/75 p-6 shadow-card">
              <h2 className="font-display text-2xl text-stone-800">{item.title}</h2>
              <p className="mt-3 text-base leading-7 text-stone-600">{item.body}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

function Feature({
  icon: Icon,
  title,
  body
}: {
  icon: typeof Heart;
  title: string;
  body: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="rounded-2xl bg-stone-100 p-3 text-stone-700">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-stone-800">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-stone-600">{body}</p>
      </div>
    </div>
  );
}
