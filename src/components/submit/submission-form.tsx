"use client";

import "cropperjs/dist/cropper.css";

import type { ReactNode } from "react";
import { useRef, useState, useTransition } from "react";
import Cropper, { type ReactCropperElement } from "react-cropper";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Eye, LoaderCircle, UploadCloud } from "lucide-react";
import { TEMPLATE_OPTIONS, WRITING_PROMPTS } from "@/lib/constants";
import type { MemorialSnapshot } from "@/lib/types";
import { submissionSchema } from "@/lib/validation/submission";
import { MemorialTemplate } from "@/components/memorial/memorial-template";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormValues = {
  childName: string;
  displayName: string;
  shortRemembrance: string;
  birthDate: string;
  deathDate: string;
  obituaryBody: string;
  familyMessage: string;
  favoriteThings: string;
  serviceDetails: string;
  serviceOneTitle: string;
  serviceOneDate: string;
  serviceOneLocation: string;
  serviceTwoTitle: string;
  serviceTwoDate: string;
  serviceTwoLocation: string;
  charityInstructions: string;
  submitterName: string;
  submitterEmail: string;
  submitterPhone: string;
  templateId: (typeof TEMPLATE_OPTIONS)[number]["id"];
};

export function SubmissionForm() {
  const cropperRef = useRef<ReactCropperElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [uploadedAssetId, setUploadedAssetId] = useState<string>("");
  const [uploadError, setUploadError] = useState<string>("");
  const [submitState, setSubmitState] = useState<{ ok: boolean; message: string } | null>(null);
  const [isUploading, startUpload] = useTransition();
  const [isSubmitting, startSubmit] = useTransition();
  const form = useForm<FormValues>({
    resolver: zodResolver(
      submissionSchema.omit({ crop: true, uploadedAssetId: true, turnstileToken: true })
    ),
    defaultValues: {
      childName: "",
      displayName: "",
      shortRemembrance: "",
      birthDate: "",
      deathDate: "",
      obituaryBody: "",
      familyMessage: "",
      favoriteThings: "",
      serviceDetails: "",
      serviceOneTitle: "",
      serviceOneDate: "",
      serviceOneLocation: "",
      serviceTwoTitle: "",
      serviceTwoDate: "",
      serviceTwoLocation: "",
      charityInstructions: "",
      submitterName: "",
      submitterEmail: "",
      submitterPhone: "",
      templateId: TEMPLATE_OPTIONS[0].id
    }
  });
  const liveValues = form.watch();
  const livePreview: MemorialSnapshot = {
    publicationId: "preview",
    slug: "preview",
    templateId: liveValues.templateId || TEMPLATE_OPTIONS[0].id,
    childName: liveValues.childName || "Child's Full Name",
    displayName: liveValues.displayName || null,
    shortRemembrance:
      liveValues.shortRemembrance || "A gentle remembrance line will appear here if the family adds one.",
    birthDate: liveValues.birthDate || "2018-01-01",
    deathDate: liveValues.deathDate || "2024-01-01",
    obituaryBody:
      liveValues.obituaryBody ||
      "The live preview updates as the family writes. This area reflects the main obituary narrative and helps them see the tone, spacing, and structure before the final submission for approval.",
    familyMessage: liveValues.familyMessage || null,
    favoriteThings: liveValues.favoriteThings || null,
    serviceDetails: liveValues.serviceDetails || null,
    serviceOneTitle: liveValues.serviceOneTitle || null,
    serviceOneDate: liveValues.serviceOneDate || null,
    serviceOneLocation: liveValues.serviceOneLocation || null,
    serviceTwoTitle: liveValues.serviceTwoTitle || null,
    serviceTwoDate: liveValues.serviceTwoDate || null,
    serviceTwoLocation: liveValues.serviceTwoLocation || null,
    charityInstructions: liveValues.charityInstructions || null,
    primaryImageUrl: previewUrl || "/placeholder-image.svg",
    qrImageUrl: "#",
    exportUrl: "#",
    candleCount: 18
  };

  async function handleFileUpload(file: File) {
    setUploadError("");
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/uploads", {
      method: "POST",
      body: formData
    });

    const payload = (await response.json()) as { assetId?: string; previewUrl?: string; error?: string };

    if (!response.ok || !payload.assetId || !payload.previewUrl) {
      setUploadError(payload.error || "We couldn't upload that image. Please try another file.");
      return;
    }

    setUploadedAssetId(payload.assetId);
    setPreviewUrl(payload.previewUrl);
  }

  function insertPrompt(prompt: string) {
    const existing = form.getValues("obituaryBody");
    form.setValue("obituaryBody", existing ? `${existing}\n\n${prompt}` : prompt, {
      shouldValidate: true
    });
  }

  async function onSubmit(values: FormValues) {
    setSubmitState(null);

    if (!uploadedAssetId || !cropperRef.current?.cropper) {
      setUploadError("Please upload and frame a photo before submitting.");
      return;
    }

    const cropData = cropperRef.current.cropper.getData(true);
    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...values,
        uploadedAssetId,
        crop: {
          x: cropData.x,
          y: cropData.y,
          width: cropData.width,
          height: cropData.height,
          rotate: cropData.rotate,
          scaleX: cropData.scaleX,
          scaleY: cropData.scaleY
        },
        turnstileToken: "dev-bypass"
      })
    });

    const payload = (await response.json()) as { ok?: boolean; message?: string; error?: string };

    if (!response.ok) {
      setSubmitState({
        ok: false,
        message: payload.error || "We couldn't submit the memorial right now."
      });
      return;
    }

    form.reset();
    setPreviewUrl("");
    setUploadedAssetId("");
    setSubmitState({
      ok: true,
      message: payload.message || "The memorial was submitted for review."
    });
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.9fr)]">
      <form
        className="space-y-8 rounded-[32px] border border-line bg-white/80 p-6 shadow-card backdrop-blur sm:p-8"
        onSubmit={form.handleSubmit((values) => startSubmit(() => void onSubmit(values)))}
      >
        <section className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Submission</p>
            <h1 className="mt-2 font-display text-4xl text-stone-800">Create a memorial obituary</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-stone-600">
              This single form is designed to keep things gentle and manageable. You can share as much or
              as little as feels right.
            </p>
          </div>
          <div className="rounded-[24px] border border-line bg-stone-50/80 p-4 text-sm leading-6 text-stone-600">
            The preview updates as you write. Families can move between {TEMPLATE_OPTIONS.length} obituary
            styles, shape the service details, and see the memorial before the final review submission.
          </div>
        </section>

        <section className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <Field error={form.formState.errors.childName?.message} label="Child's full name">
              <Input {...form.register("childName")} placeholder="Full name" />
            </Field>
            <Field error={form.formState.errors.displayName?.message} label="Display name or nickname">
              <Input {...form.register("displayName")} placeholder="Optional nickname" />
            </Field>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Field error={form.formState.errors.birthDate?.message} label="Birth date">
              <Input {...form.register("birthDate")} type="date" />
            </Field>
            <Field error={form.formState.errors.deathDate?.message} label="Date of passing">
              <Input {...form.register("deathDate")} type="date" />
            </Field>
          </div>

          <Field error={form.formState.errors.shortRemembrance?.message} label="One-line remembrance">
            <Input {...form.register("shortRemembrance")} placeholder="Optional short remembrance line" />
          </Field>

          <Field error={form.formState.errors.obituaryBody?.message} label="Obituary">
            <Textarea
              {...form.register("obituaryBody")}
              placeholder="Share their story, what made them special, and what you want loved ones to remember."
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {WRITING_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  className="rounded-full border border-line bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-stone-100"
                  type="button"
                  onClick={() => insertPrompt(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </Field>

          <div className="grid gap-5 md:grid-cols-2">
            <Field error={form.formState.errors.favoriteThings?.message} label="Favorite things">
              <Textarea
                {...form.register("favoriteThings")}
                placeholder="Optional favorite places, toys, songs, or routines."
              />
            </Field>
            <Field error={form.formState.errors.familyMessage?.message} label="Family and loved ones">
              <Textarea {...form.register("familyMessage")} placeholder="Optional family message or loved ones section." />
            </Field>
          </div>

          <div className="grid gap-5 md:grid-cols-1">
            <Field error={form.formState.errors.serviceDetails?.message} label="Service information">
              <Textarea
                {...form.register("serviceDetails")}
                placeholder="Optional overview for the service section, such as a short invitation or guidance for loved ones."
              />
            </Field>
          </div>

          <section className="space-y-4 rounded-[28px] border border-line bg-stone-50/70 p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">
                Services And Gathering
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                These structured fields power the cleaner service cards used in the live preview and in the
                published memorial.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="space-y-4 rounded-[24px] border border-line bg-white/80 p-4">
                <p className="text-sm font-semibold text-stone-700">Service or gathering one</p>
                <Field error={form.formState.errors.serviceOneTitle?.message} label="Title">
                  <Input {...form.register("serviceOneTitle")} placeholder="Memorial service" />
                </Field>
                <Field error={form.formState.errors.serviceOneDate?.message} label="Date and time">
                  <Input {...form.register("serviceOneDate")} placeholder="Saturday, April 12 at 11:00 AM" />
                </Field>
                <Field error={form.formState.errors.serviceOneLocation?.message} label="Location">
                  <Input
                    {...form.register("serviceOneLocation")}
                    placeholder="Church, chapel, funeral home, or gathering space"
                  />
                </Field>
              </div>

              <div className="space-y-4 rounded-[24px] border border-line bg-white/80 p-4">
                <p className="text-sm font-semibold text-stone-700">Service or gathering two</p>
                <Field error={form.formState.errors.serviceTwoTitle?.message} label="Title">
                  <Input {...form.register("serviceTwoTitle")} placeholder="Butterfly release or gathering" />
                </Field>
                <Field error={form.formState.errors.serviceTwoDate?.message} label="Date and time">
                  <Input {...form.register("serviceTwoDate")} placeholder="Immediately following the service" />
                </Field>
                <Field error={form.formState.errors.serviceTwoLocation?.message} label="Location">
                  <Input
                    {...form.register("serviceTwoLocation")}
                    placeholder="Garden, cemetery, reception hall, or home"
                  />
                </Field>
              </div>
            </div>
          </section>

          <Field error={form.formState.errors.charityInstructions?.message} label="Ways to honor">
            <Textarea
              {...form.register("charityInstructions")}
              placeholder="Optional flowers, donations, remembrance gifts, or other requests for honoring the child."
            />
          </Field>

          <Field error={form.formState.errors.templateId?.message} label="Template">
            <div className="grid gap-3 xl:grid-cols-2">
              {TEMPLATE_OPTIONS.map((template) => {
                const selected = liveValues.templateId === template.id;

                return (
                  <button
                    key={template.id}
                    className={`rounded-[24px] border p-4 text-left transition ${
                      selected ? "border-stone-800 bg-stone-900 text-white" : "border-line bg-stone-50 text-stone-700"
                    }`}
                    type="button"
                    onClick={() =>
                      form.setValue("templateId", template.id, {
                        shouldDirty: true,
                        shouldValidate: true
                      })
                    }
                  >
                    <p className="font-display text-2xl">{template.name}</p>
                    <p className={`mt-2 text-sm leading-6 ${selected ? "text-stone-200" : "text-stone-500"}`}>
                      {template.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </Field>

          <div className="grid gap-5 md:grid-cols-2">
            <Field error={form.formState.errors.submitterName?.message} label="Name">
              <Input {...form.register("submitterName")} placeholder="Parent, guardian, or family member" />
            </Field>
            <Field error={form.formState.errors.submitterEmail?.message} label="Email">
              <Input {...form.register("submitterEmail")} placeholder="name@example.com" type="email" />
            </Field>
          </div>

          <Field error={form.formState.errors.submitterPhone?.message} label="Phone">
            <Input {...form.register("submitterPhone")} placeholder="Optional phone number" type="tel" />
          </Field>
        </section>

        {submitState && (
          <div
            className={`rounded-[24px] border px-4 py-3 text-sm ${
              submitState.ok ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {submitState.message}
          </div>
        )}

        <Button className="w-full sm:w-auto" disabled={isSubmitting || isUploading} type="submit">
          {isSubmitting ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
          Submit for review
        </Button>
        <p className="text-sm leading-6 text-stone-500">
          Final submission sends the memorial into the private moderation queue for approval and publication.
        </p>
      </form>

      <aside className="space-y-6 xl:sticky xl:top-6 xl:self-start">
        <div className="rounded-[32px] border border-dashed border-line bg-white/75 p-6 shadow-card">
          <Label htmlFor="hero-upload">Primary photo</Label>
          <label
            className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed border-line bg-stone-50 px-6 py-10 text-center transition hover:bg-stone-100"
            htmlFor="hero-upload"
          >
            <UploadCloud className="h-8 w-8 text-stone-500" />
            <p className="mt-4 font-medium text-stone-700">
              Upload the photo you want to feature on the memorial
            </p>
            <p className="mt-2 text-sm text-stone-500">
              JPG, PNG, or WebP. After upload you can center and frame it below.
            </p>
          </label>
          <input
            className="sr-only"
            id="hero-upload"
            name="hero-upload"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              startUpload(() => void handleFileUpload(file));
            }}
          />
          {isUploading && (
            <p className="mt-3 text-sm text-stone-500">Uploading image…</p>
          )}
          {uploadError && (
            <div className="mt-4 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{uploadError}</p>
            </div>
          )}
        </div>

        <div className="rounded-[32px] border border-line bg-white/75 p-6 shadow-card">
          <div className="mb-4">
            <h2 className="font-display text-3xl text-stone-800">Frame the portrait</h2>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              Center the child in the frame. The crop you choose here is used for the memorial and the
              generated share image.
            </p>
          </div>
          {previewUrl ? (
            <Cropper
              ref={cropperRef}
              src={previewUrl}
              style={{ height: 420, width: "100%" }}
              aspectRatio={4 / 5}
              guides={false}
              viewMode={1}
              dragMode="move"
              background={false}
              responsive
              checkOrientation={false}
              autoCropArea={0.95}
            />
          ) : (
            <div className="flex h-[420px] items-center justify-center rounded-[24px] border border-dashed border-line bg-stone-50 text-sm text-stone-500">
              Upload a photo to start framing it.
            </div>
          )}
        </div>

        <div className="rounded-[32px] border border-line bg-white/75 p-6 shadow-card">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Live preview</p>
              <h2 className="mt-2 font-display text-3xl text-stone-800">See the memorial as you build it</h2>
              <p className="mt-2 text-sm leading-6 text-stone-500">
                Change the template, write the obituary, add service cards, and adjust the photo. The preview
                updates before the final approval submission.
              </p>
            </div>
            <span className="inline-flex items-center rounded-full border border-line px-4 py-2 text-sm font-medium text-stone-700">
              <Eye className="mr-2 h-4 w-4" />
              Live
            </span>
          </div>
          <div className="max-h-[860px] overflow-auto rounded-[26px] border border-line bg-stone-100/70">
            <div className="origin-top scale-[0.72] sm:scale-[0.8] lg:scale-[0.7] xl:scale-[0.78]">
              <div className="-mb-24 -ml-20 -mr-20 -mt-24 sm:-mb-16 sm:-ml-16 sm:-mr-16 sm:-mt-16">
                <MemorialTemplate snapshot={livePreview} actions={{ onShare: true, onExport: true, candleEnabled: true }} />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
      {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}
    </div>
  );
}
