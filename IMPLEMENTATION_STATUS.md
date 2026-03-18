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
- public memorial viewing with share/export actions

It is not yet production-complete. The biggest remaining gaps are operational hardening, durable anti-abuse controls, automated test coverage, and a few roadmap features that are still only partially wired.

For the phased launch plan, see [ROADMAP.md](/Users/joe/Local%20Development/memorial-service/ROADMAP.md).
For the working launch checklist, see [GO_LIVE_CHECKLIST.md](/Users/joe/Local%20Development/memorial-service/GO_LIVE_CHECKLIST.md).

## Strategic Refocus

The product direction has been clarified:

- the public product is static memorial output
- the database is an internal tool for intake, moderation, and publication orchestration
- preservation matters across primary hosting, GitHub backup, Wayback archival, and family export
- private memorials should become a first-class publishing option with `noindex` behavior
- runtime interactive features should be minimized unless they clearly support the static-first model

This matters because one currently implemented feature no longer fits cleanly:

- the public `Light a Candle` interaction exists in code today, but it is now considered likely launch de-scope because it depends on runtime state and pushes the product away from a stricter static-site preservation model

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

- `Static Memorial Directory & Search`
  This is now a documented product requirement, but it is not implemented yet. It belongs to the static-first archive/discovery layer rather than the app runtime.

- `Native Web Share Integration`
  The live public memorial page uses `navigator.share` with clipboard fallback so sharing remains mobile-friendly.

- `Family Export`
  Published memorials can be downloaded as a self-contained export archive.

- `QR Code Generator`
  QR codes are generated during publication and exposed on the public memorial page.

- `Automated Image Optimization`
  The publication pipeline uses `sharp` to crop, resize, and optimize the primary image.

### `PARTIAL`

- `Spam & Bot Protection`
  Server-side Turnstile verification exists, but the public form currently uses a local `dev-bypass` token and does not yet render the real Turnstile widget client-side.

- `Dynamic Open Graph (OG) Tags`
  Meta tags are generated on the published memorial HTML, and an OG image file is created during publication, but the static HTML currently points OG tags at the primary memorial image rather than the generated OG asset.

- `Private Memorial Option`
  The product direction now requires a `Mark as private` option with `noindex` behavior, but this does not exist yet in the submission or publication model.

- `"Light a Candle" Interaction`
  The interaction exists in code, but it now conflicts with the clarified static-first product direction and should be treated as a scope decision rather than a settled launch feature.

### `TODO`

- None of the original vision items are completely absent, but several production-hardening pieces under the implemented items still remain open and are listed below.

## Go-Live Gaps

These are the biggest gaps between the current repo and a real public launch.

### `TODO`

- Folding the memorial experience into the larger `henzi.org` site shell, navigation, and branding
- Replacing the current standalone public app shell with `henzi.org` header/footer patterns
- Folding memorial entry points into `henzi.org` navigation rather than relying mainly on page-local buttons
- Implementing a `Mark as private` memorial option with `noindex` behavior
- Production validation of the primary static hosting path
- Clear family-facing handling for alternate and backup memorial URLs
- Final publish/runbook covering primary memorial URL, GitHub Pages backup URL, and export archive delivery
- Defining the preservation workflow across GitHub Pages, Wayback Machine, and family export
- Building the static memorial directory at `/memorials/index.html` with client-side search over `registry.json`
- Defining whether private memorials appear in the registry at all, or only as direct-link pages outside directory discovery

### `PARTIAL`

- GitHub Pages backup URLs are generated and stored, and admin delivery text includes them, but the overall family-facing backup-link strategy is not fully settled yet.
- Public memorial sharing is implemented, but go-live mobile/device QA is still pending.
- Static publication works in the repo, but the final production publish flow still needs a real deployment and smoke-test pass.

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
  The public builder is now intentionally limited to four curated template choices based on the `ExampleSite` designs:
  `classic-timeless`, `ethereal-soft`, `nature-inspired`, and `whimsical-bright`.

- `COMPLETE`
  Preview rendering now uses four genuinely different memorial compositions rather than one shared layout with color changes. Hero layout, framing, section treatment, service presentation, and typography vary by template.

- `COMPLETE`
  The builder now uses an ExampleSite-style split workflow with a compact authoring rail and a larger live memorial preview that updates as families edit the selected template, photo treatment, remembrance quote, and structured service cards.

- `PARTIAL`
  The four curated templates are materially closer to the ExampleSite art direction and no longer read as generic website skins, but they still need a focused polish pass with real sample content and print review before they should be considered final.

- `TODO`
  Template preview thumbnails outside the live preview panel.

### Media and Asset Handling

- `COMPLETE`
  Upload endpoint, file validation, asset persistence, crop metadata capture, processed memorial image generation, QR generation, export asset generation.

- `COMPLETE`
  Multi-photo layout treatments have been removed. Templates now assume at most one uploaded image and fall back to typography-led rendering when no image is provided.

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

- `PARTIAL`
  A motif-selection/data path still exists internally, but the visible SVG motif UI and template rendering have been removed for now because the current execution was not strong enough for launch quality.

- `COMPLETE`
  Unpublish flow updates database state and removes the primary generated memorial directory.

- `PARTIAL`
  GitHub Pages backup publishing is implemented as a git-based deployment hook, but it depends on environment configuration and has not been hardened with retries, health checks, or background-job isolation.

- `PARTIAL`
  Primary static publication artifacts are generated on disk, but production Nginx serving is only documented/configured in `nginx.memorial.conf`; it has not been exercised by automated tests inside this repo.

- `PARTIAL`
  The architecture is mostly aligned with static publication, but the product still has some runtime-oriented behavior that should be removed or explicitly justified before launch.

- `TODO`
  Background job queue for publish/export/backup tasks.

- `TODO`
  Publication retry tooling and failure recovery UI.

- `TODO`
  Private memorial publishing mode with `noindex` handling and clearly defined backup/archive behavior.

- `TODO`
  Wayback Machine archival workflow for public memorials.

- `TODO`
  Static directory generation for `/memorials/index.html`, including:
  - latest memorial grid generation
  - client-side search over `registry.json`
  - thumbnail and permalink output
  - archive-status footer
  - relative-path-safe CSS/JS/JSON assets

- `TODO`
  The Henzi "Lifeboat" resilience layer from [Mirroring.md](/Users/joe/Local%20Development/memorial-service/Mirroring.md), including:
  - multi-point mirror tracking per memorial
  - `registry.json` as a sidecar source of truth
  - self-hydrating mirror footer in generated static HTML
  - support for future non-GitHub mirrors such as Arweave

- `PARTIAL`
  GitHub Pages mirroring exists as a publish target, but the broader resilience architecture described in [Mirroring.md](/Users/joe/Local%20Development/memorial-service/Mirroring.md) is not implemented yet. There is no global registry, no per-page mirror footer, no archive URL harvesting, and no asynchronous state-machine worker around approval.

- `TODO`
  Client-side memorial directory search remains unbuilt. There is no static `/memorials/index.html` page yet, no rendered card grid, and no registry-driven directory hydration path.

### Public Memorial Experience

- `COMPLETE`
  Public memorial page route, mobile-friendly share/copy link actions, export download, QR actions, and backup/export-aware rendering.

- `PARTIAL`
  Backup memorial pages are rendered as static output, but the user-facing fallback/continuity messaging is still minimal.

- `PARTIAL`
  The public memorial route is working, but it still behaves like a standalone app experience rather than a fully folded-in `henzi.org` feature area.

- `PARTIAL`
  Candle interaction exists today, but it is under strategic review because it weakens the stricter static-site model the product now wants to preserve.

- `TODO`
  Print-specific stylesheet and print QA.

### Trust, Safety, and Operations

- `COMPLETE`
  Basic rate limiting is present on upload, submission, candle, and admin login endpoints.

- `PARTIAL`
  Current rate limiting is in-memory only, which is acceptable for local development but not durable enough for multi-process or long-running production use.

- `COMPLETE`
  Database backup scripts exist and produce timestamped raw and zipped archives.

- `COMPLETE`
  Local reset tooling now exists for test cleanup. `npm run local:reset` clears memorial data plus generated artifacts while preserving admin access, and `npm run local:reset:hard` recreates the local PostgreSQL volume from scratch.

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
- A manual end-to-end testing guide now exists in [TESTING.md](/Users/joe/Local%20Development/memorial-service/TESTING.md), but automated smoke coverage still needs to be built.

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
10. Prepare a temporary Henzi pilot page and a lightweight feedback loop for invited testers before full launch.
11. Build the static memorial directory and define its privacy, indexing, and mirror behavior.
