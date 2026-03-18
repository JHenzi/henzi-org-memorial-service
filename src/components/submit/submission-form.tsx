"use client";

import "cropperjs/dist/cropper.css";

import type { ReactNode } from "react";
import { useRef, useState, useTransition } from "react";
import Cropper, { type ReactCropperElement } from "react-cropper";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Eye, LoaderCircle, UploadCloud, X } from "lucide-react";
import { MemorialTemplate } from "@/components/memorial/memorial-template";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ColorPaletteId, MotifOptionId } from "@/lib/constants";
import { TEMPLATE_OPTIONS, WRITING_PROMPTS } from "@/lib/constants";
import type { CropMetadata, MemorialSnapshot } from "@/lib/types";
import { submissionSchema } from "@/lib/validation/submission";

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
  colorPaletteId: ColorPaletteId;
  motifStyleId: MotifOptionId;
};

const DEFAULT_CROP: CropMetadata = {
  x: 0,
  y: 0,
  width: 1000,
  height: 1250,
  rotate: 0,
  scaleX: 1,
  scaleY: 1
};

export function SubmissionForm() {
  const cropperRef = useRef<ReactCropperElement>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploadedAssetId, setUploadedAssetId] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [cropSelection, setCropSelection] = useState<CropMetadata | null>(null);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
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
      templateId: TEMPLATE_OPTIONS[0].id,
      colorPaletteId: "template-default",
      motifStyleId: "template-default"
    }
  });

  const liveValues = form.watch();
  const livePreview: MemorialSnapshot = {
    publicationId: "preview",
    slug: "preview",
    templateId: liveValues.templateId || TEMPLATE_OPTIONS[0].id,
    colorPaletteId: liveValues.colorPaletteId || "template-default",
    motifStyleId: liveValues.motifStyleId || "template-default",
    childName: liveValues.childName || "Child's Full Name",
    displayName: liveValues.displayName || null,
    shortRemembrance: liveValues.shortRemembrance || "Forever loved, forever held in tender hearts.",
    birthDate: liveValues.birthDate || "2018-01-01",
    deathDate: liveValues.deathDate || "2024-01-01",
    obituaryBody:
      liveValues.obituaryBody ||
      "This page is a place to gather the story, the love, and the details that matter most. Families can shape it gently, then submit it when it feels ready to honor the child they miss.",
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
    primaryImageUrl: previewUrl || null,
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
    setCropSelection(DEFAULT_CROP);
    setIsCropperOpen(true);
  }

  function syncCropSelection() {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) {
      return;
    }

    const cropData = cropper.getData(true);
    setCropSelection({
      x: cropData.x,
      y: cropData.y,
      width: cropData.width,
      height: cropData.height,
      rotate: cropData.rotate,
      scaleX: cropData.scaleX,
      scaleY: cropData.scaleY
    });
  }

  function insertPrompt(prompt: string) {
    const existing = form.getValues("obituaryBody");
    form.setValue("obituaryBody", existing ? `${existing}\n\n${prompt}` : prompt, {
      shouldValidate: true
    });
  }

  async function onSubmit(values: FormValues) {
    setSubmitState(null);

    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...values,
        uploadedAssetId,
        crop: cropSelection,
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
    setCropSelection(null);
    setIsCropperOpen(false);
    setSubmitState({
      ok: true,
      message: payload.message || "The memorial was submitted for review."
    });
  }

  return (
    <>
      <div className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)] 2xl:grid-cols-[340px_minmax(0,1fr)]">
        <aside className="rounded-[28px] border border-brandBlue/10 bg-[var(--glass-bg)] shadow-card backdrop-blur xl:sticky xl:top-3 xl:max-h-[calc(100vh-1.5rem)] xl:overflow-y-auto">
          <div className="space-y-4 p-4 sm:p-5">
            <form className="space-y-4" onSubmit={form.handleSubmit((values) => startSubmit(() => void onSubmit(values)))}>
              <SidebarSection title="Design">
                <div className="grid gap-2">
                  {TEMPLATE_OPTIONS.map((template) => {
                    const selected = liveValues.templateId === template.id;

                    return (
                      <button
                        key={template.id}
                        className={`rounded-[16px] border px-3 py-2 text-left transition ${
                          selected
                            ? "border-brandBlue bg-brandBlue text-white shadow-[0_10px_24px_rgba(30,58,95,0.18)]"
                            : "border-brandBlue/12 bg-surface-soft text-brandBlue hover:border-brandBlue/25 hover:bg-brandBlue/5"
                        }`}
                        title={template.summary}
                        type="button"
                        onClick={() =>
                          form.setValue("templateId", template.id, {
                            shouldDirty: true,
                            shouldValidate: true
                          })
                        }
                      >
                        <span className="block text-sm font-semibold leading-5">{template.name}</span>
                      </button>
                    );
                  })}
                </div>

              </SidebarSection>

              <SidebarSection title="Photo">
                <Label htmlFor="hero-upload">Primary portrait</Label>
                <label
                  className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-[20px] border border-dashed border-brandBlue/20 bg-surface-soft px-4 py-6 text-center transition hover:border-brandBlue/35 hover:bg-brandBlue/5"
                  htmlFor="hero-upload"
                >
                  <UploadCloud className="h-7 w-7 text-brandBlue/70" />
                  <p className="mt-3 text-sm font-semibold text-brandBlue">
                    {previewUrl ? "Replace memorial photo" : "Upload a memorial photo"}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-warmGray">
                    JPG, PNG, or WebP. Optional.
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

                {previewUrl ? (
                  <div className="mt-4 rounded-[22px] border border-brandBlue/12 bg-surface-soft p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt="Selected memorial portrait" className="h-48 w-full rounded-[18px] object-cover" src={previewUrl} />
                    <div className="mt-3 flex gap-2">
                      <Button className="flex-1" type="button" variant="secondary" onClick={() => setIsCropperOpen(true)}>
                        Frame photo
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-xs leading-5 text-warmGray">
                    Every template works with or without a photo.
                  </p>
                )}

                {isUploading ? <p className="mt-3 text-sm text-warmGray">Uploading image…</p> : null}
                {uploadError ? (
                  <div className="mt-3 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{uploadError}</p>
                  </div>
                ) : null}
              </SidebarSection>

              <SidebarSection title="Memorial">
                <div className="grid gap-4">
                  <Field error={form.formState.errors.childName?.message} label="Child's full name">
                    <Input {...form.register("childName")} placeholder="Full name" />
                  </Field>
                  <Field error={form.formState.errors.displayName?.message} label="Display name or nickname">
                    <Input {...form.register("displayName")} placeholder="Optional nickname" />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field error={form.formState.errors.birthDate?.message} label="Birth date">
                      <Input {...form.register("birthDate")} type="date" />
                    </Field>
                    <Field error={form.formState.errors.deathDate?.message} label="Date of passing">
                      <Input {...form.register("deathDate")} type="date" />
                    </Field>
                  </div>
                  <Field error={form.formState.errors.shortRemembrance?.message} label="One-line remembrance">
                    <Input {...form.register("shortRemembrance")} placeholder="Optional remembrance line" />
                  </Field>
                  <Field error={form.formState.errors.obituaryBody?.message} label="Obituary">
                    <Textarea
                      {...form.register("obituaryBody")}
                      className="min-h-36"
                      placeholder="Share their story, what made them special, and what you want loved ones to remember."
                    />
                    <div className="mt-3 flex flex-wrap gap-2">
                      {WRITING_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          className="rounded-full border border-brandBlue/12 bg-surface-soft px-3 py-1.5 text-xs font-medium text-brandBlue transition hover:border-brandBlue/25 hover:bg-brandBlue/5"
                          type="button"
                          onClick={() => insertPrompt(prompt)}
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </Field>
                  <Field error={form.formState.errors.favoriteThings?.message} label="Favorite things">
                    <Textarea
                      {...form.register("favoriteThings")}
                      className="min-h-20"
                      placeholder="Favorite toys, songs, routines, places, or little details."
                    />
                  </Field>
                  <Field error={form.formState.errors.familyMessage?.message} label="Family and loved ones">
                    <Textarea
                      {...form.register("familyMessage")}
                      className="min-h-20"
                      placeholder="Family message, loved ones, or names the family wants included."
                    />
                  </Field>
                </div>
              </SidebarSection>

              <SidebarSection title="Gathering">
                <Field error={form.formState.errors.serviceDetails?.message} label="Service introduction">
                  <Textarea
                    {...form.register("serviceDetails")}
                    className="min-h-24"
                    placeholder="Optional short introduction above the service cards."
                  />
                </Field>
                <div className="grid gap-4">
                  <div className="rounded-[20px] border border-brandBlue/12 bg-surface-soft p-4">
                    <p className="mb-3 text-sm font-semibold text-brandBlue">Gathering one</p>
                    <div className="grid gap-3">
                      <Input {...form.register("serviceOneTitle")} placeholder="Memorial service" />
                      <Input {...form.register("serviceOneDate")} placeholder="Saturday, April 12 at 11:00 AM" />
                      <Input {...form.register("serviceOneLocation")} placeholder="Chapel, church, funeral home, or hall" />
                    </div>
                  </div>
                  <div className="rounded-[20px] border border-brandBlue/12 bg-surface-soft p-4">
                    <p className="mb-3 text-sm font-semibold text-brandBlue">Gathering two</p>
                    <div className="grid gap-3">
                      <Input {...form.register("serviceTwoTitle")} placeholder="Reception, release, or visitation" />
                      <Input {...form.register("serviceTwoDate")} placeholder="Immediately following the service" />
                      <Input {...form.register("serviceTwoLocation")} placeholder="Garden, cemetery, hall, or home" />
                    </div>
                  </div>
                </div>
              </SidebarSection>

              <SidebarSection title="Contact">
                <div className="grid gap-4">
                  <Field error={form.formState.errors.charityInstructions?.message} label="Ways to honor">
                    <Textarea
                      {...form.register("charityInstructions")}
                      className="min-h-20"
                      placeholder="Flowers, donations, remembrance gifts, or other requests."
                    />
                  </Field>
                  <Field error={form.formState.errors.submitterName?.message} label="Name">
                    <Input {...form.register("submitterName")} placeholder="Parent, guardian, or family member" />
                  </Field>
                  <Field error={form.formState.errors.submitterEmail?.message} label="Email">
                    <Input {...form.register("submitterEmail")} placeholder="name@example.com" type="email" />
                  </Field>
                  <Field error={form.formState.errors.submitterPhone?.message} label="Phone">
                    <Input {...form.register("submitterPhone")} placeholder="Optional phone number" type="tel" />
                  </Field>
                </div>
              </SidebarSection>

              {submitState ? (
                <div
                  className={`rounded-[24px] border px-4 py-3 text-sm ${
                    submitState.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-rose-200 bg-rose-50 text-rose-700"
                  }`}
                >
                  {submitState.message}
                </div>
              ) : null}

              <div className="rounded-[24px] border border-brandBlue/12 bg-surface-soft p-4">
                <Button className="w-full" disabled={isSubmitting || isUploading} type="submit">
                  {isSubmitting ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Submit for review
                </Button>
                <p className="mt-3 text-sm leading-6 text-warmGray">
                  Final submission sends the obituary into the private moderation queue for approval before it goes live.
                </p>
              </div>
            </form>
          </div>
        </aside>

        <section className="rounded-[34px] border border-brandBlue/10 bg-[linear-gradient(180deg,rgba(30,58,95,0.05)_0%,rgba(201,169,97,0.08)_100%)] p-3 shadow-card xl:min-h-[calc(100vh-1.5rem)] xl:overflow-hidden">
          <div className="flex h-full flex-col rounded-[28px] border border-brandBlue/10 bg-white/65">
            <div className="flex items-center justify-between border-b border-brandBlue/10 px-5 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-warmGray">Live preview</p>
                <h2 className="mt-1 font-display text-3xl text-brandBlue">Memorial preview</h2>
              </div>
              <span className="inline-flex items-center rounded-full border border-brandBlue/12 bg-white/90 px-4 py-2 text-sm font-medium text-brandBlue">
                <Eye className="mr-2 h-4 w-4" />
                Live
              </span>
            </div>

            <div className="flex-1 overflow-auto px-2 py-2 sm:px-3">
              <div className="flex min-h-full items-start justify-center rounded-[24px] bg-[linear-gradient(180deg,rgba(30,58,95,0.04)_0%,rgba(255,255,255,0.9)_100%)] p-3 sm:p-4 lg:p-6">
                <div className="origin-top scale-[0.68] sm:scale-[0.76] lg:scale-[0.9] 2xl:scale-[0.98]">
                  <div className="-mb-32 -ml-28 -mr-28 -mt-28 sm:-mb-24 sm:-ml-24 sm:-mr-24 sm:-mt-24 lg:-mb-12 lg:-ml-12 lg:-mr-12 lg:-mt-12">
                    <MemorialTemplate
                      snapshot={livePreview}
                      actions={{ onShare: true, onExport: true, candleEnabled: true }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {isCropperOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brandBlue/55 p-4 backdrop-blur-sm">
          <div className="w-full max-w-5xl rounded-[32px] border border-brandBlue/10 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-brandBlue/10 px-6 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-warmGray">Crop photo</p>
                <h2 className="mt-1 font-display text-3xl text-brandBlue">Frame the memorial portrait</h2>
              </div>
              <button
                aria-label="Close crop dialog"
                className="rounded-full border border-brandBlue/12 p-2 text-brandBlue transition hover:bg-brandBlue/5"
                type="button"
                onClick={() => setIsCropperOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 p-6">
              <p className="max-w-2xl text-sm leading-6 text-warmGray">
                Center the child in the frame. This crop is used for the memorial page and the generated share image.
              </p>
              {previewUrl ? (
                <Cropper
                  ref={cropperRef}
                  src={previewUrl}
                  style={{ height: 520, width: "100%" }}
                  aspectRatio={4 / 5}
                  guides={false}
                  viewMode={1}
                  dragMode="move"
                  background={false}
                  responsive
                  checkOrientation={false}
                  autoCropArea={0.95}
                  ready={syncCropSelection}
                  cropend={syncCropSelection}
                  zoom={syncCropSelection}
                />
              ) : (
                <div className="flex h-[520px] items-center justify-center rounded-[24px] border border-dashed border-brandBlue/15 bg-surface-soft text-sm text-warmGray">
                  Upload a photo to start framing it.
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3 border-t border-brandBlue/10 px-6 py-4">
              <Button type="button" variant="secondary" onClick={() => setIsCropperOpen(false)}>
                Cancel
              </Button>
              <Button
                type="button"
                onClick={() => {
                  syncCropSelection();
                  setIsCropperOpen(false);
                }}
              >
                Use this framing
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function SidebarSection({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[22px] border border-brandBlue/10 bg-white/90 p-4">
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-warmGray">{title}</p>
      <div className="space-y-4">{children}</div>
    </section>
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
