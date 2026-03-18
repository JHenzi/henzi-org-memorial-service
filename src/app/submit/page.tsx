import { AppBrand } from "@/components/app-brand";
import { SubmissionForm } from "@/components/submit/submission-form";

export default function SubmitPage() {
  return (
    <main className="min-h-screen px-3 py-3 sm:px-4 sm:py-4 lg:px-5 lg:py-5">
      <div className="mx-auto max-w-[1800px] space-y-3">
        <div className="rounded-[24px] border border-brandBlue/10 bg-[var(--glass-bg)] px-5 py-4 shadow-card backdrop-blur">
          <AppBrand subtitle="Take your time. Build a memorial with care while the full page stays visible beside you." />
          <p className="mt-2 text-sm leading-6 text-warmGray">
            Choose a design, add their story, frame a photo if you have one, and submit the memorial when it feels ready for review.
          </p>
        </div>
        <SubmissionForm />
      </div>
    </main>
  );
}
