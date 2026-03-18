import { AppBrand } from "@/components/app-brand";
import { SubmissionForm } from "@/components/submit/submission-form";

export default function SubmitPage() {
  return (
    <main className="min-h-screen px-3 py-3 sm:px-4 sm:py-4 lg:px-5 lg:py-5">
      <div className="mx-auto max-w-[1800px] space-y-3">
        <div className="rounded-[24px] border border-line bg-white/82 px-5 py-4 shadow-card backdrop-blur">
          <AppBrand subtitle="Build the memorial in a compact authoring rail while the full obituary preview stays visible beside it." />
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Choose a design, add the story, frame the image, and submit the finished obituary for review.
          </p>
        </div>
        <SubmissionForm />
      </div>
    </main>
  );
}
