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
import { COLOR_PALETTE_OPTIONS, TEMPLATE_OPTIONS, WRITING_PROMPTS } from "@/lib/constants";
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
  colorPaletteId: (typeof COLOR_PALETTE_OPTIONS)[number]["id"];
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
      colorPaletteId: COLOR_PALETTE_OPTIONS[0].id
    }
  });

  const liveValues = form.watch();
  const livePreview: MemorialSnapshot = {
    publicationId: "preview",
    slug: "preview",
    templateId: liveValues.templateId || TEMPLATE_OPTIONS[0].id,
    colorPaletteId: liveValues.colorPaletteId || COLOR_PALETTE_OPTIONS[0].id,
    childName: liveValues.childName || "Child's Full Name",
    displayName: liveValues.displayName || null,
    shortRemembrance:
      liveValues.shortRemembrance || "A gentle remembrance line will appear here if the family adds one.",
    birthDate: liveValues.birthDate || "2018-01-01",
    deathDate: liveValues.deathDate || "2024-01-01",
    obituaryBody:
      liveValues.obituaryBody ||
      "The live preview updates as the family writes. This larger canvas is meant to feel closer to the finished published memorial while the family is still building it.",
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
      <div className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)] 2xl:grid-cols-[380px_minmax(0,1fr)]">
        <aside className="rounded-[30px] border border-line bg-white/88 shadow-card backdrop-blur xl:h-[calc(100vh-3rem)] xl:overflow-y-auto">
          <div className="space-y-6 p-5 sm:p-6">
            <form className="space-y-5" onSubmit={form.handleSubmit((values) => startSubmit(() => void onSubmit(values)))}>
              <SidebarSection title="Photo">
                <Label htmlFor="hero-upload">Primary portrait</Label>
                <label
                  className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed border-line bg-stone-50 px-5 py-7 text-center transition hover:bg-stone-100"
                  htmlFor="hero-upload"
                >
                  <UploadCloud className="h-7 w-7 text-stone-500" />
                  <p className="mt-3 text-sm font-semibold text-stone-700">
                    {previewUrl ? "Replace memorial photo" : "Upload a memorial photo"}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-stone-500">
                    JPG, PNG, or WebP. Optional. Framing happens in a separate crop window.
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
                  <div className="mt-4 rounded-[22px] border border-line bg-stone-50 p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt="Selected memorial portrait" className="h-48 w-full rounded-[18px] object-cover" src={previewUrl} />
                    <div className="mt-3 flex gap-2">
                      <Button className="flex-1" type="button" variant="secondary" onClick={() => setIsCropperOpen(true)}>
                        Frame photo
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-xs leading-5 text-stone-500">
                    Every template now works with or without a photo. If you skip the image, the memorial will lean on typography and decorative motif graphics instead.
                  </p>
                )}

                {isUploading ? <p className="mt-3 text-sm text-stone-500">Uploading image…</p> : null}
                {uploadError ? (
                  <div className="mt-3 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{uploadError}</p>
                  </div>
                ) : null}
              </SidebarSection>

              <SidebarSection title="Template">
                <div className="grid gap-2">
                  {TEMPLATE_OPTIONS.map((template) => {
                    const selected = liveValues.templateId === template.id;

                    return (
                      <button
                        key={template.id}
                        className={`rounded-[18px] border px-4 py-2.5 text-left transition ${
                          selected
                            ? "border-stone-800 bg-stone-900 text-white shadow-md"
                            : "border-line bg-stone-50 text-stone-700 hover:bg-stone-100"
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
                        <span className="block font-display text-lg leading-6">{template.name}</span>
                      </button>
                    );
                  })}
                </div>

              </SidebarSection>

              <SidebarSection title="Details">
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
                </div>
              </SidebarSection>

              <SidebarSection title="Story">
                <Field error={form.formState.errors.obituaryBody?.message} label="Obituary">
                  <Textarea
                    {...form.register("obituaryBody")}
                    className="min-h-44"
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
                <Field error={form.formState.errors.favoriteThings?.message} label="Favorite things">
                  <Textarea
                    {...form.register("favoriteThings")}
                    className="min-h-24"
                    placeholder="Favorite toys, songs, routines, places, or little details."
                  />
                </Field>
                <Field error={form.formState.errors.familyMessage?.message} label="Family and loved ones">
                  <Textarea
                    {...form.register("familyMessage")}
                    className="min-h-24"
                    placeholder="Family message, loved ones, or names the family wants included."
                  />
                </Field>
              </SidebarSection>

              <SidebarSection title="Services">
                <Field error={form.formState.errors.serviceDetails?.message} label="Service introduction">
                  <Textarea
                    {...form.register("serviceDetails")}
                    className="min-h-24"
                    placeholder="Optional short introduction above the service cards."
                  />
                </Field>
                <div className="grid gap-4">
                  <div className="rounded-[22px] border border-line bg-stone-50 p-4">
                    <p className="mb-3 text-sm font-semibold text-stone-700">Service or gathering one</p>
                    <div className="grid gap-3">
                      <Input {...form.register("serviceOneTitle")} placeholder="Memorial service" />
                      <Input {...form.register("serviceOneDate")} placeholder="Saturday, April 12 at 11:00 AM" />
                      <Input {...form.register("serviceOneLocation")} placeholder="Chapel, church, funeral home, or hall" />
                    </div>
                  </div>
                  <div className="rounded-[22px] border border-line bg-stone-50 p-4">
                    <p className="mb-3 text-sm font-semibold text-stone-700">Service or gathering two</p>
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
                      className="min-h-24"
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

              <div className="rounded-[24px] border border-line bg-stone-50 p-4">
                <Button className="w-full" disabled={isSubmitting || isUploading} type="submit">
                  {isSubmitting ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Submit for review
                </Button>
                <p className="mt-3 text-sm leading-6 text-stone-500">
                  Final submission sends the obituary into the private moderation queue for approval before it goes live. A photo is welcome, but not required.
                </p>
              </div>
            </form>
          </div>
        </aside>

        <section className="rounded-[34px] border border-line bg-[#ebe2d5]/40 p-3 shadow-card xl:h-[calc(100vh-3rem)] xl:overflow-hidden">
          <div className="flex h-full flex-col rounded-[28px] border border-line bg-white/40">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Live preview</p>
                <h2 className="mt-1 font-display text-3xl text-stone-800">Published memorial view</h2>
              </div>
              <span className="inline-flex items-center rounded-full border border-line bg-white/80 px-4 py-2 text-sm font-medium text-stone-700">
                <Eye className="mr-2 h-4 w-4" />
                Live
              </span>
            </div>

            <div className="flex-1 overflow-auto px-2 py-2 sm:px-3">
              <div className="flex min-h-full items-start justify-center rounded-[24px] bg-stone-100/55 p-3 sm:p-4 lg:p-6">
                <div className="origin-top scale-[0.64] sm:scale-[0.72] lg:scale-[0.84] 2xl:scale-[0.94]">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-5xl rounded-[32px] border border-line bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Crop photo</p>
                <h2 className="mt-1 font-display text-3xl text-stone-800">Frame the memorial portrait</h2>
              </div>
              <button
                aria-label="Close crop dialog"
                className="rounded-full border border-line p-2 text-stone-600 transition hover:bg-stone-100"
                type="button"
                onClick={() => setIsCropperOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 p-6">
              <p className="max-w-2xl text-sm leading-6 text-stone-500">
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
                <div className="flex h-[520px] items-center justify-center rounded-[24px] border border-dashed border-line bg-stone-50 text-sm text-stone-500">
                  Upload a photo to start framing it.
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3 border-t border-line px-6 py-4">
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
    <section className="rounded-[26px] border border-line bg-white/82 p-4">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">{title}</p>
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
