import Link from "next/link";
import { LogOut } from "lucide-react";
import { AppBrand } from "@/components/app-brand";
import { Button } from "@/components/ui/button";

export function AdminShell({
  title,
  description,
  children
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 rounded-[32px] border border-brandBlue/10 bg-[var(--glass-bg)] p-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
          <div>
            <AppBrand compact subtitle="Admin moderation and publication console" />
            <p className="mt-4 text-sm uppercase tracking-[0.3em] text-warmGray">Admin</p>
            <h1 className="mt-2 font-display text-4xl text-brandBlue">{title}</h1>
            {description ? <p className="mt-2 max-w-2xl text-sm text-warmGray">{description}</p> : null}
          </div>
          <div className="flex gap-3">
            <Button asChild variant="secondary">
              <Link href="/admin/submissions">Submissions</Link>
            </Button>
            <form action="/api/admin/logout" method="post">
              <Button variant="ghost" type="submit">
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </Button>
            </form>
          </div>
        </header>
        {children}
      </div>
    </main>
  );
}
