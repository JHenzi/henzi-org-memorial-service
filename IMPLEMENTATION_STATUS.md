# Implementation Status

This document records what is currently implemented in the codebase, what is only partially implemented, and what is still open or TODO.

Status labels:

- `COMPLETE` means the feature exists in code and is wired into the app flow
- `PARTIAL` means there is code or scaffolding, but important pieces are still missing
- `TODO` means planned but not yet implemented

## Current Snapshot

The application now has a working end-to-end foundation:

- public memorial submission flow
- live template preview while writing
- admin moderation flow
- publication snapshot generation
- primary static memorial generation
- GitHub Pages backup publishing hook
- family export archive generation
- public memorial viewing with share/export/candle actions

It is not yet production-complete. The biggest remaining gaps are operational hardening, durable anti-abuse controls, automated test coverage, and a few roadmap features that are still only partially wired.

## Vision Checklist

### `COMPLETE`

- `Single-Page Submission Form`
  Public submission form exists at `/submit` and includes obituary fields, submitter contact fields, template selection, image upload, and crop framing.

- `Template Selector`
  Template selection is implemented and families can switch templates during authoring.

- `Interactive Image Cropper`
  Client-side cropping is implemented with `react-cropper`, and crop metadata is stored and used during publication when a family uploads a photo.

- `Legacy Writing Prompts`
  Prompt chips are present in the obituary editor and can be inserted into the draft content.

- `Pre-Publish Moderation Dashboard`
  Admin login, submission list, review detail, approve, reject, unpublish, and republish flows are implemented.

- `Static Page Generator`
  Approval generates static memorial package output on local disk.

- `Native Web Share Integration`
  The live public memorial page uses `navigator.share` with clipboard fallback so sharing remains mobile-friendly.

- `Family Export`
  Published memorials can be downloaded as a self-contained export archive.

- `QR Code Generator`
  QR codes are generated during publication and exposed on the public memorial page.

- `"Light a Candle" Interaction`
  Public candle interaction exists and stores lightweight tribute events without comments.

- `Automated Image Optimization`
  The publication pipeline uses `sharp` to crop, resize, and optimize the primary image.

### `PARTIAL`

- `Spam & Bot Protection`
  Server-side Turnstile verification exists, but the public form currently uses a local `dev-bypass` token and does not yet render the real Turnstile widget client-side.

- `Dynamic Open Graph (OG) Tags`
  Meta tags are generated on the published memorial HTML, and an OG image file is created during publication, but the static HTML currently points OG tags at the primary memorial image rather than the generated OG asset.

### `TODO`

- None of the original vision items are completely absent, but several production-hardening pieces under the implemented items still remain open and are listed below.

## Feature Area Status

### Submission Experience

- `COMPLETE`
  Single-page form, required/optional fields, inline validation, supportive copy, contact fields aligned with the Henzi contact form pattern, and final submission for moderation.

- `COMPLETE`
  Live authoring preview so users can select a template, write content, and see the memorial update before final submission.

- `COMPLETE`
  Structured service/gathering inputs are available in the authoring flow and feed directly into the preview and publication output.

- `COMPLETE`
  Memorials now support either one uploaded photo or no photo at all, and the live preview/publication output adapts accordingly.

- `TODO`
  Save-and-return draft flow.

- `TODO`
  Autosave or recovery across browser sessions.

### Template and Design System

- `COMPLETE`
  Fourteen template options are now registered:
  `quiet-classic`, `gentle-garden`, `cloudline-minimal`, `starlight-remembrance`, `linen-keepsake`, `storybook-collage`, `ethereal-soft`, `classic-timeless`, `whimsical-bright`, `nature-inspired`, `moonlit-lullaby`, `little-sunbeam`, `tiny-blossom`, `storybook-sky`.

- `COMPLETE`
  Preview rendering changes more than color alone. Hero layout, framing, section treatment, and typography vary by template.

- `COMPLETE`
  The builder now uses an ExampleSite-style split workflow: families can edit content and see a richer live preview that includes the selected template, photo treatment, remembrance quote treatment, and structured service cards.

- `COMPLETE`
  Templates now include SVG motif graphics and more differentiated families, including darker, more serious layouts and softer/playful baby-oriented directions.

- `PARTIAL`
  The fourteen templates are functional, but they still need a focused polish pass to sharpen the visual differences and better match the full design guidance intent.

- `TODO`
  Template preview thumbnails outside the live preview panel.

### Media and Asset Handling

- `COMPLETE`
  Upload endpoint, file validation, asset persistence, crop metadata capture, processed memorial image generation, QR generation, export asset generation.

- `COMPLETE`
  Multi-photo layout treatments have been removed. Templates now assume at most one uploaded image and fall back to motif-led rendering when no image is provided.

- `PARTIAL`
  Storage abstraction exists, but only the local disk implementation is built.

- `TODO`
  S3-compatible storage backend.

- `TODO`
  CDN-backed public asset delivery.

### Moderation and Admin

- `COMPLETE`
  Local admin auth, queue, detail page, publication actions, delivery links, and publication target visibility.

- `PARTIAL`
  The schema includes `moderation_note`, but there is no implemented moderator-notes UI or workflow yet.

- `TODO`
  Request-revision workflow.

- `TODO`
  Spam-signal summary surfaced to moderators.

- `TODO`
  Search and filtering in the admin queue.

### Publication and Delivery

- `COMPLETE`
  Immutable publication snapshot, slug generation, primary static package generation, family export archive generation, and GitHub Pages backup export package generation.

- `COMPLETE`
  The richer template model now flows through both runtime preview and generated static memorial HTML, so the published/exported memorial more closely matches the authoring preview.

- `COMPLETE`
  Decorative SVG motif treatments are now present in both the live React memorial renderer and the static/exported HTML renderer.

- `COMPLETE`
  Unpublish flow updates database state and removes the primary generated memorial directory.

- `PARTIAL`
  GitHub Pages backup publishing is implemented as a git-based deployment hook, but it depends on environment configuration and has not been hardened with retries, health checks, or background-job isolation.

- `PARTIAL`
  Primary static publication artifacts are generated on disk, but production Nginx serving is only documented/configured in `nginx.memorial.conf`; it has not been exercised by automated tests inside this repo.

- `TODO`
  Background job queue for publish/export/backup tasks.

- `TODO`
  Publication retry tooling and failure recovery UI.

### Public Memorial Experience

- `COMPLETE`
  Public memorial page route, mobile-friendly share/copy link actions, export download, QR actions, candle interaction, and backup/export-aware rendering.

- `PARTIAL`
  Backup memorial pages are rendered as static output, but the user-facing fallback/continuity messaging is still minimal.

- `TODO`
  Print-specific stylesheet and print QA.

### Trust, Safety, and Operations

- `COMPLETE`
  Basic rate limiting is present on upload, submission, candle, and admin login endpoints.

- `PARTIAL`
  Current rate limiting is in-memory only, which is acceptable for local development but not durable enough for multi-process or long-running production use.

- `COMPLETE`
  Database backup scripts exist and produce timestamped raw and zipped archives.

- `TODO`
  Durable rate limiting store such as Redis.

- `TODO`
  Scheduled/nightly automated backup execution.

- `TODO`
  Restore procedure documentation and restore test.

## Engineering Status

### `COMPLETE`

- Next.js app scaffold
- Tailwind setup
- Drizzle schema and generated migrations
- Docker Compose for local live-reload app development and PostgreSQL
- Env-driven app and database ports
- `restart: always` on the database service
- Build passes
- Typecheck passes

### `PARTIAL`

- There is no automated test suite yet beyond build/type verification.
- There is no CI workflow in the repo yet.
- The optional runtime container still exists, but the recommended public deployment model remains static memorial hosting rather than a long-running public Node container.

### `TODO`

- Unit tests for validation, publication, and storage adapters
- Integration tests for submission and moderation APIs
- End-to-end tests for the submit/publish/view flow
- CI pipeline for typecheck, lint, build, and tests

## Short Open/TODO List

These are the highest-value next tasks:

1. Replace `dev-bypass` with the real client-side Turnstile widget on the submission page.
2. Wire published pages to use the generated OG image asset in metadata.
3. Move rate limiting out of in-memory state into a durable store.
4. Add moderator notes and spam-signal visibility to the admin detail page.
5. Add automated tests for submission, approval, publication, and export flows.
6. Add production-hardened GitHub Pages publish retry/error handling.
7. Add an S3/CDN storage backend behind the existing storage interface.
8. Add template thumbnail previews and stronger per-template art direction polish.
9. Decide whether to expose a single curated custom palette option in the UI later, rather than a broad per-template color editor.
