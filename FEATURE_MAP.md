# Feature Map for the Child Memorial Obituary Application

## Purpose

This document expands the product vision into a build-oriented map of the application. It translates the high-level feature list into concrete product capabilities, system requirements, dependencies, and phased implementation priorities.

The goal is to give us a working planning document we can follow later when we begin designing schemas, building the frontend, and implementing the backend.

For current implementation progress, see [IMPLEMENTATION_STATUS.md](/Users/joe/Local%20Development/memorial-service/IMPLEMENTATION_STATUS.md).
For phased remaining work, see [ROADMAP.md](/Users/joe/Local%20Development/memorial-service/ROADMAP.md).
For launch tracking, see [GO_LIVE_CHECKLIST.md](/Users/joe/Local%20Development/memorial-service/GO_LIVE_CHECKLIST.md).
For resilience-layer design, see [Mirroring.md](/Users/joe/Local%20Development/memorial-service/Mirroring.md).

## Product Summary

The application is a memorial publishing platform focused on obituary pages for children who have passed away.

The core promise of the product is:

- A grieving family can submit a memorial with minimal effort
- The memorial is reviewed privately before publication
- Once approved, the memorial becomes a beautiful, lightweight public page
- The page is easy to share digitally, especially from mobile devices, and easy to use during funeral and remembrance events
- The family can export the memorial as a self-contained artifact for safekeeping or alternate hosting
- The published memorial should exist as a static artifact independent of the application runtime

This is not a general social memorial network. It is a moderated, static-first obituary publishing system with careful presentation, preservation goals, and minimal runtime dependence.

## Primary Users

### 1. Family Submitter

This user is usually a parent, guardian, or close family member creating the obituary.

Needs:

- A low-friction submission flow
- Emotional support during writing
- Confidence that the memorial will look dignified
- Simple photo upload and crop behavior
- Minimal configuration burden

### 2. Site Administrator or Moderator

This user reviews submissions before anything becomes public.

Needs:

- A private queue of submissions
- Ability to review content, images, and selected template
- Ability to approve, reject, or request revision
- Confidence that abusive or spam submissions are filtered out
- Clear publication state management

### 3. Memorial Visitor

This user arrives through a direct link, QR code, or shared social post.

Needs:

- A fast-loading page
- A clear and respectful memorial experience
- Easy mobile-friendly sharing options
- Good viewing on mobile devices

## Product Goals

### Primary Goals

- Help families publish a child memorial obituary with as little friction as possible
- Keep the public page emotionally appropriate and visually strong
- Ensure every public page is reviewed before publication
- Make the published page inexpensive to host and easy to scale

### Secondary Goals

- Make memorials easy to share across devices and contexts, with strong support for phone-based/native sharing
- Support print use for funeral programs and handouts
- Ensure families can export a published memorial without being dependent on the live platform
- Preserve memorials as static files that can be mirrored and archived outside the app
- Reduce risk from spam, bots, and unmoderated user-generated content

### Non-Goals for Early Versions

- Public comment systems
- Runtime tribute systems that depend on live application state
- Social profiles or follower systems
- Rich account management for families
- Complex family self-service editing after publication
- Large multimedia memorial experiences with video, music, or autoplay

## Core Product Flows

The application can be understood as five major flows.

### Flow 1: Submission

1. Family opens the submission page
2. Family enters obituary details and uploads a photo
3. Family chooses a template
4. Family uses writing prompts if needed
5. Family crops the image
6. Family submits for review

### Flow 2: Moderation

1. Submission enters a private review queue
2. Moderator reviews text, image, and template choice
3. Moderator approves, rejects, or flags the submission
4. On approval, the memorial moves into publication

### Flow 3: Publication

1. Approved memorial content is normalized
2. Image assets are optimized
3. Static memorial page is generated
4. OG tags and share assets are generated
5. QR code is created
6. Public URL becomes available
7. Backup/mirror copies are generated for preservation
8. Family export archive is generated

### Flow 4: Viewing and Sharing

1. Visitor opens the memorial page
2. Visitor reads obituary and views photo
3. Visitor shares using mobile-native share tools when available, with copy-link fallback
4. Visitor may scan or download a QR code
5. Family may download an export archive of the memorial

### Flow 4A: Directory and Search

1. Visitor opens `/memorials/index.html`
2. Browser loads the static directory shell
3. Client-side JavaScript fetches `registry.json`
4. The page renders a recent memorial grid from the registry
5. Search input filters the local registry data in real time
6. Visitor opens a memorial directly from its static permalink

### Flow 5: Ongoing Management

1. Admin can unpublish or update a memorial if necessary
2. Static memorial artifacts remain stable and low-cost
3. Backup, mirror, and archive copies remain part of the preservation strategy

## Static-First Product Principle

The database should be treated as an internal tool for:

- intake
- moderation
- publication orchestration
- metadata tracking

The public memorial itself should be treated as:

- static output
- portable
- exportable
- mirrorable
- archivable

This distinction matters because it keeps the product aligned with preservation rather than runtime interactivity.

It also implies a second static surface in addition to each memorial page:

- a memorial directory/index page
- powered by a static sidecar registry rather than live SQL queries

## Lifeboat Resilience Principle

The mirroring strategy should evolve toward the Lifeboat architecture described in [Mirroring.md](/Users/joe/Local%20Development/memorial-service/Mirroring.md).

That means each memorial should eventually be treated as:

- a standalone portable HTML artifact
- published to more than one destination
- tracked in a sidecar `registry.json`
- able to disclose alternate mirrors through generated HTML without requiring the primary database to stay online forever

## Feature Domains

The vision breaks down into several feature domains. Each domain below includes the purpose, feature set, and supporting requirements.

## 1. Submission Experience

This domain covers the public form families use to create a memorial.

### Goal

Create the easiest possible path from blank page to submitted memorial.

### Features

- Single-page submission form
- Guided field grouping
- Inline validation
- Save-friendly behavior within the session
- Clear required versus optional fields
- Soft error states and supportive language

### Required Fields for MVP

- Child's full name
- Birth date
- Death date
- Primary photo
- Main obituary text
- Submitter contact information for moderation follow-up

### Optional Fields for MVP

- Display name or nickname
- Short remembrance line
- Service information
- Family and loved ones section
- Favorite things or personality details
- Donation or flower instructions
- `Mark as private` option with `noindex` behavior

### Supporting Requirements

- Form state management
- Upload handling
- Server-side validation
- Submission status tracking
- Clear success and error messaging

### Risks

- Too many required fields will create emotional friction
- Too few fields may create weak memorial pages

## 2. Content Authoring Support

This domain covers tools that help families write during grief.

### Goal

Reduce writer's block without making the memorial feel templated or robotic.

### Features

- Legacy writing prompts
- Prompt chips grouped by theme
- Optional example phrases
- Optional structured helpers for favorite things and family relationships

### Prompt Categories

- Personality and spirit
- Favorite activities
- How the child was loved
- Memorable qualities
- Service and remembrance details

### Supporting Requirements

- Prompt content library
- UI for inserting or adapting prompt text
- Guardrails to keep prompts optional and unobtrusive

### Risks

- Overly generic prompts may make pages feel canned
- Too much prompt content can overwhelm submitters

## 3. Template and Theme System

This domain covers how the memorial is visually styled.

### Goal

Offer a small number of emotionally appropriate obituary templates with consistent structure.

That set should intentionally include:

- softer baby-oriented options
- darker and more serious options
- more professional/formal layouts
- a few more playful keepsake directions
- strong visual identity without relying on distracting decorative overlays

### Features

- Template selector with 3 to 4 launch themes
- Shared obituary layout with different visual skins
- Preview state before submission
- Theme-specific typography and palette tokens
- Strong no-photo rendering for every template

### Launch Recommendation

- Quiet Classic
- Gentle Garden
- Cloudline Minimal
- Starlight Remembrance

### Supporting Requirements

- Template token system
- Shared rendering component
- Preview thumbnails
- Theme-safe image cropping rules

### Risks

- Too many templates increase decision fatigue
- Too much visual difference can complicate QA and publication output

## 4. Image Intake and Media Processing

This domain covers photo upload, crop, storage, and optimization.

### Goal

Ensure family photos upload easily and display beautifully across template, mobile, share, and print contexts.

### Features

- Single-image upload in submission flow
- Client-side cropper
- Preview after crop
- Backend image optimization
- Derivative image generation for page, OG image, and thumbnail use

### Core Image Operations

- Validate type and size
- Strip harmful metadata if needed
- Resize for target layouts
- Compress for web delivery
- Store original and processed versions appropriately

### Supporting Requirements

- Object storage
- Signed or controlled upload flow
- Background processing job or synchronous processing path
- Asset metadata persistence
- Publication output that remains valid when hosted as plain files

### Risks

- Poor crop defaults can damage the emotional quality of the page
- Unoptimized uploads can raise storage and bandwidth costs

## 5. Moderation and Review

This domain covers private review before publication.

### Goal

Prevent unreviewed or abusive content from appearing publicly.

### Features

- Pre-publish moderation dashboard
- Review queue
- Submission detail view
- Approve, reject, and unpublish actions
- Status labels and timestamps
- Internal moderator notes

### Suggested Submission States

- `draft` if drafts are added later
- `submitted`
- `under_review`
- `approved`
- `rejected`
- `published`
- `unpublished`

### Moderator View Should Include

- Text content
- Selected template
- Photo preview
- Submitter contact info
- Spam signal summary
- Publication readiness checks

### Supporting Requirements

- Authentication for admins
- Role protection
- Audit trail
- Status transition rules

### Risks

- Weak state management can cause accidental publication
- Lack of auditability makes moderation harder to trust

## 6. Publication Engine

This domain covers converting approved submissions into public pages.

### Goal

Create fast, stable, low-cost memorial pages that are easy to host and share.

### Features

- Static page generation for approved memorials
- Stable public URLs
- Regeneration on approved edits
- Automatic page invalidation or refresh after changes

### Publication Responsibilities

- Normalize content
- Resolve template and theme selection
- Bind processed images
- Build metadata
- Emit static HTML output
- Store publication timestamp and URL

### Supporting Requirements

- Generator pipeline
- Output directory or object storage
- Slug generation strategy
- Idempotent rebuild process

### Risks

- Publication logic tightly coupled to moderation can become brittle
- Rebuild bugs may create stale public pages

## 7. Sharing and Distribution

This domain covers how the memorial spreads across digital and physical contexts.

### Goal

Make the memorial easy to open, share, and print without extra work for families.

### Features

- Dynamic OG tags
- Native Web Share integration
- Copy-link fallback
- QR code generation and download

### OG Requirements

- Child's name
- Remembrance subtitle if available
- Dignified photo crop
- Template-safe preview composition

### QR Code Requirements

- Generated per public memorial URL
- Downloadable as image
- Reliable scan performance in print

### Supporting Requirements

- Metadata generation service
- Share image generation path
- QR asset generation and storage

### Risks

- Poor OG image layout weakens the first impression of shared pages
- Over-designed share assets may become unreadable in feed previews

## 8. Static Directory and Search

This domain covers the static memorial index page that acts as a quiet entry into the archive.

### Goal

Provide a respectful, fast, resilient way to browse and find memorials even if the main application server is offline.

### Features

- Pre-rendered `/memorials/index.html`
- Client-side search over a static `registry.json`
- Search by first name, last name, and optional city/state
- Default "recent memorials" grid when no search term is active
- Static memorial cards with thumbnail, name, years, and permalink
- A technical archive-status footer that explains the static/preserved nature of the directory

### Technical Rules

- No `POST` requests
- No server-side search dependency
- Relative-path CSS, JS, and JSON assets so the directory survives domain changes and mirror hosting
- Client-side registry fetch followed by instant in-browser filtering
- Thumbnail lazy loading to keep initial load light

### Supporting Requirements

- Publication step that regenerates `registry.json`
- Directory build step that emits `/memorials/index.html`
- Registry schema that includes:
  - name
  - years or birth/death dates
  - optional location
  - thumbnail URL
  - slug/permalink
  - privacy/indexing state
  - known mirror URLs when applicable
- Search library or lightweight in-browser filtering path
- Directory-safe relative asset paths

### UX Notes

- Tone should feel quiet, technical, and durable rather than promotional
- Serif headings can carry the memorial tone
- Monospace or restrained sans-serif can support technical/archive details
- The page should use generous whitespace and never feel crowded

### Risks

- Registry growth can make naive client-side rendering sluggish if not paged or trimmed
- Privacy mistakes in the registry could expose memorials that should remain direct-link only
- Absolute asset paths would make mirrors and domain moves more brittle

## 9. Privacy and Preservation Layer

This domain covers the static-first rules that protect memorials as lasting artifacts.

### Goal

Keep memorials portable, preservable, and respectful without adding unnecessary runtime interactivity.

### Features

- `Mark as private` option
- `noindex` handling for private memorials
- GitHub Pages mirror strategy
- Wayback Machine archival workflow for eligible public memorials
- Family export package for long-term safekeeping
- Global `registry.json` mapping memorial slugs to known mirrors
- Static memorial directory powered by `registry.json`
- Self-hydrating resilience footer in generated memorial HTML
- Future archive targets such as Arweave/permaweb

### Design Constraints

- Public memorial pages should remain fundamentally static
- Private memorials should not be broadly indexable
- Preservation paths should not depend on live app-only behavior
- The database should remain an internal publication tool, not the public product itself

### Supporting Requirements

- Publication metadata for privacy/indexing state
- Mirror eligibility rules
- Archive/export completeness checks
- Clear canonical URL rules
- Registry update flow during publication
- Archive URL capture after submission to external archives
- A publish state machine that can finalize only after mirror metadata is known
- Registry update flow that excludes or treats private memorials correctly

### Risks

- Private memorials could be exposed incorrectly if indexing rules are inconsistent
- Preservation workflows can drift if mirror/export/archive behavior is not clearly defined
- Directory/discovery rules can conflict with privacy unless registry inclusion is explicit and testable

## 10. Trust, Safety, and Abuse Prevention

This domain covers protection against spam and misuse.

### Goal

Protect the submission form, memorial pages, and lightweight interactions from automated or malicious abuse.

### Features

- Invisible CAPTCHA or challenge such as Cloudflare Turnstile
- Server-side rate limiting
- Basic spam heuristics on submission
- IP or fingerprint-aware protections where appropriate

### Abuse Surfaces

- Form submission endpoint
- Image upload endpoint
- Admin login area

### Supporting Requirements

- Middleware or edge protections
- Logging for suspicious activity
- Failure-safe form experience when anti-bot tooling fails

### Risks

- Anti-bot tooling that is too aggressive may harm legitimate grieving families
- Anti-bot tooling that is too weak may expose the platform to junk content

## 10. Admin and Operational Support

This domain covers the minimum internal tools required to operate the application safely.

### Goal

Give administrators enough control to manage content and recover from errors.

### Features

- Admin authentication
- Submission queue filters
- Basic search by child name or status
- Manual republish
- Manual unpublish
- Asset visibility
- Error visibility for failed page generation

### Supporting Requirements

- Access control
- Operational logs
- Manual recovery path for failed jobs

## Supporting System Components

To support the feature domains above, the application will need a number of shared system components.

## Content Model

Suggested primary entities:

- `submission`
- `memorial`
- `image_asset`
- `publication`
- `moderation_note`
- `admin_user`
- `mirror_registry_entry`

### Submission Entity Should Track

- Submission ID
- Submitter info
- Structured obituary fields
- Selected template
- Upload references
- Review state
- Safety signals
- Created and updated timestamps

### Memorial Entity Should Track

- Public-facing content snapshot
- Current publication state
- Theme selection
- Primary asset references
- Public URL and slug

### Publication Entity Should Track

- Build status
- Build timestamp
- Output path
- OG metadata
- QR asset reference
- known mirror URLs

### Mirror Registry Entry Should Track

- memorial slug
- primary URL
- mirror map object
- archive timestamps
- last registry update timestamp

## State Management

The product will need strong state boundaries between:

- Unsubmitted form data
- Submitted but unpublished content
- Approved content ready for publication
- Public published memorial content

This separation matters because approved public content should be treated as a controlled snapshot, not just a live reflection of a mutable form record.

## URL Strategy

Public URLs should be:

- Stable
- Human-readable
- Safe for sharing and print

Possible pattern:

- `/memorials/{slug}`

Slug rules should:

- Avoid collisions
- Support duplicate names safely
- Preserve dignity and readability

## Asset Strategy

Asset handling should distinguish between:

- Original upload
- Cropped display asset
- Optimized public image
- OG share image
- QR code image

This will keep the rendering pipeline predictable.

## Cross-Cutting Requirements

These requirements affect multiple domains and should be treated as foundational.

### Accessibility

- Semantic page structure
- Good contrast
- Mobile readability
- Reduced motion support
- Keyboard access in key flows

### Performance

- Static public pages
- Optimized images
- Minimal client-side JS on the public memorial page
- Good Core Web Vitals on mobile

### Privacy and Sensitivity

- Only request necessary submitter information
- Keep admin-only fields private
- Avoid leaking unpublished content
- Treat all content as grief-sensitive

### Reliability

- Publication jobs should be repeatable
- Failed publishes should be recoverable
- Critical user flows should have clear error states
- Mirroring and archive metadata should be recoverable even if one mirror target fails

## MVP Recommendation

The first version should focus on the smallest set of features that produce a high-quality moderated obituary publishing workflow.

### MVP Scope

- Single-page submission form
- One primary photo upload
- Client-side cropper
- Writing prompts
- Four obituary templates
- Admin moderation dashboard
- Approval and rejection flow
- Static page generation
- Dynamic OG metadata
- Native share support
- QR code generation
- Image optimization
- CAPTCHA and rate limiting
- Private memorial option
- GitHub backup and preservation flow
- Lifeboat registry and mirror footer foundation

### Why This Is the MVP

These features cover the full lifecycle from submission to static public memorial use. The emphasis should be on dignity, preservation, and portability rather than live social interaction.

## Suggested Delivery Phases

Even if the MVP includes all vision items, the build work should still happen in phases.

### Phase 1: Foundation

- Project setup
- Data model
- Asset storage strategy
- Template token system
- Auth for admin area
- Basic submission schema

### Phase 2: Authoring and Intake

- Single-page submission form
- Validation
- Photo upload
- Image cropper
- Writing prompts
- Template selection

### Phase 3: Review and Publication

- Moderation dashboard
- Status workflow
- Approval and rejection actions
- Static page generation
- Image optimization pipeline

### Phase 4: Sharing and Preservation

- OG metadata generation
- Web Share integration
- QR code generation
- Private memorial option
- GitHub backup flow
- Wayback archival workflow
- Registry.json generation/update
- Mirror footer hydration in generated HTML

### Phase 5: Hardening and Polish

- CAPTCHA
- Rate limiting
- Logging and error handling
- Accessibility review
- Print tuning
- Mobile polish

## Feature Dependency Map

Some features can only be built cleanly after others exist.

### Foundational Dependencies

- Data model before moderation
- Asset strategy before image optimization
- Theme token system before template selector
- Publication state model before static generation

### Mid-Layer Dependencies

- Image cropper before polished template preview
- Approval workflow before public memorial generation
- Processed images before reliable OG output

### Late-Layer Dependencies

- Stable public URL before QR generation
- Stable public URL and canonical strategy before backup/archive handling
- Stable mirror identifiers before registry updates
- Final template layout rules before print optimization

## Open Product Questions

These should be answered before implementation gets too far.

- Will families create memorials anonymously or with a lightweight email verification step?
- Can a family return later to edit a submitted memorial before review?
- Can moderators request revisions, or only approve/reject?
- Should private memorials be mirrored to GitHub Pages, or only kept on the primary static host and family export path?
- How should Wayback Machine archival be triggered and tracked?
- Should the registry be hosted directly on GitHub Pages, a CDN path, or both?
- When the registry and SQL database disagree, which one is authoritative for public mirror discovery?
- Will memorials ever expire, archive, or be hidden after a period of time?
- Will there be one primary image only at launch, or a small optional gallery?
- Should the public page include a printable layout mode?
- How much religious customization should be allowed in templates?

## Recommended Next Documents

This feature map should lead to four follow-up planning documents:

- A data model and schema document
- A submission flow and form field specification
- A moderation workflow specification
- A page rendering and publication architecture document

## Summary

The application is best understood as a moderated obituary publishing pipeline with a grief-sensitive frontend and a static-first publishing model. The visible memorial page is only one part of the product. To support that page well, we also need structured intake, supportive authoring tools, safe moderation, reliable publication, image handling, privacy controls, and preservation workflows.

If we build around those systems from the start, the product can stay simple for families while remaining operationally safe and technically lightweight.
