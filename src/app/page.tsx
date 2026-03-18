import Link from "next/link";
import { Heart, ShieldCheck, Sparkles, Share2 } from "lucide-react";
import { AppBrand } from "@/components/app-brand";

const highlights = [
  {
    title: "Guided with care",
    body: "One simple, supportive flow for their story, photo, and memorial design."
  },
  {
    title: "Thoughtfully reviewed",
    body: "Each memorial remains private until it has been carefully reviewed before going live."
  },
  {
    title: "Always there for you",
    body: "Each memorial can be shared with loved ones and kept safely through backup and export options."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <section className="grid gap-10 rounded-[36px] border border-brandBlue/10 bg-[var(--glass-bg)] p-8 shadow-card backdrop-blur md:grid-cols-[1.3fr_0.9fr] md:p-12">
          <div className="space-y-6">
            <AppBrand
              className="max-w-xl"
              subtitle="A quiet, supportive memorial service for children and the families who love them."
            />
            <div className="space-y-4">
              <p className="inline-flex rounded-full bg-brandGreen px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-white">
                A protected place to remember
              </p>
              <h1 className="max-w-3xl font-display text-5xl leading-none text-brandBlue sm:text-6xl">
                A gentle space to honor their light.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-warmGray">
                We know that finding the words can feel impossible. This service offers a simple, beautiful
                way to share your child&apos;s story, protect their memory, and give loved ones a place to
                remember them with you.
              </p>
              <div className="max-w-2xl rounded-[24px] border border-brandBlue/10 bg-white/80 px-5 py-4">
                <p className="text-sm leading-7 text-warmGray">
                  We have tried to make this process quiet, clear, and gentle: a place to choose a design,
                  add their story, and keep their memory safe without the noise of the open internet.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                className="rounded-full border border-brandBlue bg-brandBlue px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(30,58,95,0.18)] transition hover:border-brandGreen hover:bg-brandGreen"
                href="/submit"
              >
                Create a memorial
              </Link>
              <Link
                className="rounded-full border border-brandBlue/15 bg-white px-5 py-3 text-sm font-semibold text-brandBlue transition hover:border-brandBlue/30 hover:bg-surface-soft"
                href="/admin/login"
              >
                Admin sign in
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-brandBlue/10 bg-white p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-warmGray">Here to help</p>
            <div className="mt-6 space-y-5">
              <Feature
                icon={Heart}
                title="Gentle writing support"
                body="Gentle prompts help you find the right words when they feel hard to find."
              />
              <Feature
                icon={Sparkles}
                title="Beautiful, simple designs"
                body="A small set of thoughtful memorial styles honors their unique spirit without overwhelming you with choices."
              />
              <Feature
                icon={ShieldCheck}
                title="A protected space"
                body="Each memorial is reviewed with care before it becomes public so families can share with more peace of mind."
              />
              <Feature
                icon={Share2}
                title="Keep their memory close"
                body="Share with loved ones, download a family archive, and keep a lasting copy of their memorial."
              />
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="rounded-[24px] border border-brandBlue/10 bg-white/90 p-6 shadow-card">
              <h2 className="font-display text-2xl text-brandBlue">{item.title}</h2>
              <p className="mt-3 text-base leading-7 text-warmGray">{item.body}</p>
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
      <div className="rounded-2xl bg-brandBlue/6 p-3 text-brandBlue">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-brandBlue">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-warmGray">{body}</p>
      </div>
    </div>
  );
}
