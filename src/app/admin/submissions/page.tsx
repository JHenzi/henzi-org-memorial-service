import Link from "next/link";
import { desc } from "drizzle-orm";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdminSession } from "@/lib/auth";
import { db } from "@/db";
import { submissions } from "@/db/schema";
import { formatDate } from "@/lib/utils";

export default async function AdminSubmissionsPage() {
  await requireAdminSession();

  const items = await db.query.submissions.findMany({
    orderBy: [desc(submissions.createdAt)],
    with: {
      primaryImageAsset: true
    }
  });

  return (
    <AdminShell
      title="Submission queue"
      description="Review incoming memorials, publish approved pages, and keep track of backup and export delivery."
    >
      <section className="overflow-hidden rounded-[32px] border border-brandBlue/10 bg-[var(--glass-bg)] shadow-card">
        <div className="grid grid-cols-[1.4fr_0.9fr_0.8fr_0.8fr] gap-4 border-b border-line px-6 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-warmGray">
          <span>Memorial</span>
          <span>Submitter</span>
          <span>Status</span>
          <span>Created</span>
        </div>
        <div className="divide-y divide-line">
          {items.map((item) => (
            <Link
              key={item.id}
              className="grid grid-cols-[1.4fr_0.9fr_0.8fr_0.8fr] gap-4 px-6 py-5 transition hover:bg-brandBlue/5"
              href={`/admin/submissions/${item.id}`}
            >
              <div>
                <p className="font-display text-2xl text-brandBlue">{item.childName}</p>
                <p className="mt-1 text-sm text-warmGray">{item.shortRemembrance || "No remembrance line yet"}</p>
              </div>
              <div className="text-sm text-warmGray">
                <p>{item.submitterName}</p>
                <p>{item.submitterEmail}</p>
                {item.submitterPhone ? <p>{item.submitterPhone}</p> : null}
              </div>
              <div className="text-sm font-medium capitalize text-brandBlue">{item.moderationStatus}</div>
              <div className="text-sm text-warmGray">{formatDate(item.createdAt)}</div>
            </Link>
          ))}
          {items.length === 0 && <div className="px-6 py-10 text-sm text-warmGray">No submissions yet.</div>}
        </div>
      </section>
    </AdminShell>
  );
}
