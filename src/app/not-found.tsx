import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="max-w-lg rounded-[32px] border border-brandBlue/10 bg-[var(--glass-bg)] p-8 text-center shadow-card">
        <p className="text-sm uppercase tracking-[0.3em] text-warmGray">Not found</p>
        <h1 className="mt-3 font-display text-5xl text-brandBlue">We couldn&apos;t find that memorial.</h1>
        <p className="mt-4 text-base leading-7 text-warmGray">
          The page may have moved, been unpublished, or the link may be incomplete.
        </p>
        <div className="mt-6">
          <Link className="rounded-full border border-brandBlue bg-brandBlue px-5 py-3 text-sm font-semibold text-white" href="/">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
