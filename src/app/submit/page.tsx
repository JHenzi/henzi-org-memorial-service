import { AppBrand } from "@/components/app-brand";
import { SubmissionForm } from "@/components/submit/submission-form";

export default function SubmitPage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="rounded-[28px] border border-line bg-white/70 px-6 py-5 shadow-card">
          <AppBrand
            subtitle="Create a child memorial obituary with moderation, backup publishing, and family export support."
          />
        </div>
        <SubmissionForm />
      </div>
    </main>
  );
}
