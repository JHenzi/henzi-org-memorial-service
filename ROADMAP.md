# Roadmap

This document turns the current codebase state into a practical roadmap.

It is meant to answer four questions:

- What is already working
- What is still missing from the original vision
- What is required before go-live
- What can wait until after launch

For code-level implementation detail, see [IMPLEMENTATION_STATUS.md](/Users/joe/Local%20Development/memorial-service/IMPLEMENTATION_STATUS.md).

## Current Position

The product has a usable foundation today:

- families can draft and submit memorials
- moderators can review and approve them
- approved memorials generate static output
- memorials can be mirrored to GitHub Pages
- families can export a memorial package

The product direction is now more clearly static-first:

- the database is an internal authoring/moderation tool
- the public memorial is the generated static artifact
- preservation matters more than ongoing runtime interactivity

The largest remaining work is no longer “build the app from scratch.”
It is now:

- launch hardening
- publication reliability
- production QA
- clearer `henzi.org` integration

## What Is Done

- Public submission flow at `/submit`
- Live preview while editing
- Four ExampleSite-based obituary templates
- Optional photo with crop modal
- One-photo-or-no-photo template support
- Writing prompts
- Admin moderation queue
- Approve, reject, unpublish, republish
- Static memorial generation
- GitHub Pages mirror publishing hook
- Family export archive generation
- Public memorial page with share, QR, and export actions
- Database backup scripts

## New Static Directory Requirement

The memorial system now also needs a quiet, static archive entry point:

- `/memorials/index.html` should be generated as a static directory page
- it should hydrate from a static `registry.json`
- search should happen entirely in the browser
- the directory should still function if the main application runtime is unavailable

This is not a traditional server-rendered archive page. It is part of the static preservation/discovery layer.

## Scope Correction

The roadmap should now assume these product rules:

- static memorial pages are the real product
- the database is not the canonical public experience
- public preservation matters across:
  - primary host
  - GitHub Pages mirror
  - Wayback Machine archival
  - family export
- private memorials should be supported as a first-class option
- runtime social-style interaction should be minimized

That means the existing candle interaction should be treated as a likely launch de-scope item unless there is a compelling reason to keep runtime behavior.

## Resilience Layer

The mirroring strategy is now further defined by the Lifeboat architecture in [Mirroring.md](/Users/joe/Local%20Development/memorial-service/Mirroring.md).

That spec adds three important planning ideas:

- each memorial should become a portable standalone HTML container
- mirrors should be tracked per memorial in a shared `registry.json`
- generated memorial HTML should be able to reveal alternate preserved copies through a self-hydrating footer when the registry is available

## Still Missing From Vision

These items were part of the original vision or implied by it, but are not fully complete yet.

### High Priority

- Real client-side Cloudflare Turnstile widget
- Durable rate limiting beyond in-memory storage
- Final OG image wiring so published pages consistently point at generated `og.png`
- Production-ready GitHub Pages mirror handling and failure recovery
- `Mark as private` memorial option with `noindex` behavior
- Wayback Machine preservation workflow for public memorials
- Lifeboat registry architecture (`registry.json` + per-page mirror links)
- Static memorial directory generation with client-side search and card rendering

### Medium Priority

- Stronger family-facing continuity messaging around the backup memorial URL
- Better admin visibility into backup publish failures
- Better print validation for service programs and handouts
- Static-first review of any features that still depend on runtime state
- Registry/directory performance strategy as the archive grows

### Lower Priority

- S3-compatible storage
- CDN-backed asset delivery

## Pre-Go-Live Roadmap

These are the items that should be treated as the launch roadmap.

### 1. Henzi.org Integration

Goal:
Make the memorial product feel like a native part of `henzi.org`, not a separate microsite.

Tasks:

- Audit the existing `henzi.org` public header, footer, navigation, spacing, and brand treatments
- Decide where the memorial service lives in the `henzi.org` information architecture
- Add the memorial entry point into the real `henzi.org` navigation model
- Replace any standalone app shell with the `henzi.org` header/footer/branding pattern
- Bring the memorial home/landing experience into the `henzi.org` visual system while preserving the obituary template interiors
- Confirm logo, colors, typography, buttons, and content rhythm match `henzi.org` expectations
- Decide the final public URL strategy inside the larger site
  - example: `/memorials`
  - example: `/services/memorials`
  - example: `/obituaries`
- Confirm submit flow entry points from the main site
  - navbar
  - homepage/service page CTA
  - footer or support pages if needed
- Confirm whether published memorial pages inherit the full `henzi.org` chrome or use a reduced memorial-specific shell that still clearly belongs to Henzi

### 2. Submission And Safety Hardening

Goal:
Prevent abuse and remove dev-only shortcuts before launch.

Tasks:

- Replace `dev-bypass` with a real Turnstile widget in the public form
- Verify Turnstile server-side validation in production
- Replace in-memory rate limiting with a durable store
- Add a `Mark as private` option to the submission/publish model
- Define the behavior of private memorials:
  - `noindex`
  - not included in public discovery
  - intentionally shared by direct link
- Confirm upload, submit, and admin-login throttling under real load

### 3. Publication And Mirror Reliability

Goal:
Make primary and backup publication dependable and understandable.

Tasks:

- Verify the primary static hosting path end to end
- Verify how primary memorial pages are published within the `henzi.org` hosting/deployment model
- Verify GitHub Pages mirror publishing end to end
- Confirm mirrored memorial URLs are deterministic and correct
- Confirm canonical tags on the GitHub Pages copy point to the primary memorial URL
- Define which memorials are eligible for GitHub Pages mirroring:
  - public only
  - or public + private with `noindex`
- Improve admin feedback when the backup publish fails
- Define and test a Wayback Machine archival workflow for public memorials
- Add the Lifeboat `registry.json` sidecar and decide where it is hosted
- Generate `/memorials/index.html` from the same publication data that feeds `registry.json`
- Define the mirror model in the registry:
  - primary
  - GitHub Pages
  - Wayback snapshot
  - future archival targets such as Arweave
- Build the static directory search experience:
  - recent memorial grid
  - in-browser name/location filtering
  - permalink cards
  - archive-status footer
- Ensure all directory CSS/JS/JSON assets are relative-pathed for portability
- Decide whether directory thumbnails are fully local, mirrored, or externally archived
- Add a self-healing resilience footer to generated static memorial HTML that reads mirror links from the registry
- Ensure the footer fails silently when the registry is unavailable
- Decide whether CSS/assets in mirrored memorial output should be fully inlined or otherwise hardened for portability
- Decide the final family-facing wording for:
  - primary memorial URL
  - backup memorial URL
  - export archive link
- Decide whether the family should see the backup URL on the public memorial page, only in admin delivery text, or via approval email later

### 4. Public Memorial Experience Polish

Goal:
Make the final memorial pages feel finished, trustworthy, and worthy of public use.

Tasks:

- Final polish pass on the four templates using real memorial sample content
- Validate no-photo layouts on all four templates
- Validate photo layouts on all four templates
- Verify mobile share behavior on iPhone and Android
- Verify copy-link fallback on desktop/mobile browsers that do not support native share
- Validate export archive output visually
- Remove the candle interaction from launch scope, or explicitly justify keeping it in a static-first model
- Add print QA and print-specific adjustments if needed
- Design and polish the static memorial directory so it feels quiet, respectful, and durable rather than promotional

### 5. Go-Live QA And Testing

Goal:
Move from “works locally” to “safe to launch.”

Tasks:

- Write end-to-end smoke tests for submit → approve → publish → view
- Add approval-path coverage for:
  - photo memorial
  - no-photo memorial
  - all four templates
- Add tests for export generation
- Add tests for GitHub Pages mirror publishing
- Add tests for unpublished memorial removal
- Add tests for backup canonical/noindex behavior
- Use [TESTING.md](/Users/joe/Local%20Development/memorial-service/TESTING.md) as the manual smoke-test runbook until automation lands
- Use `npm run local:reset` between test rounds so internal review data does not accumulate

### 6. Temporary Henzi Pilot

Goal:
Get real user feedback in a controlled environment before full public rollout.

Tasks:

- Decide the temporary Henzi URL for the pilot experience
- Add memorial entry points into the appropriate temporary Henzi page/nav surface
- Make it clear the experience is a guided pilot, not the final public release
- Keep moderation manual during the pilot
- Decide what sample/public memorial content can safely be used for testing
- Define how invited testers give feedback
  - direct email
  - simple form
  - guided interview
- Track feedback themes:
  - emotional tone
  - ease of use
  - template preference
  - mobile behavior
  - trust in sharing/export/preservation
- Use the reset flow to clear internal test memorials between pilot prep rounds
- Decide what pilot feedback must be resolved before broader rollout

### 7. Operational Readiness

Goal:
Make sure the site can be restored, monitored, and maintained.

Tasks:

- Document restore steps for database and generated files
- Test restore procedure from a real backup archive
- Confirm nightly backup automation plan
- Confirm production environment variables and secrets
- Confirm admin credential rotation procedure
- Define the asynchronous approval/publish state machine described in [Mirroring.md](/Users/joe/Local%20Development/memorial-service/Mirroring.md):
  - generate standalone HTML
  - deploy GitHub mirror
  - archive externally
  - capture resulting URLs
  - update registry
  - finalize publication state

## Post-Launch Roadmap

These items are valuable, but should not block launch.

### Platform And Infrastructure

- S3-compatible asset storage
- CDN-backed public asset delivery
- Background job queue for publication/export/mirror tasks
- Retry tooling for failed backup publishes
- Additional archive targets such as Arweave/permaweb

### Product Improvements

- Save-and-return drafts
- Autosave across sessions
- Moderator notes UI
- Admin queue filtering and search
- Template thumbnails
- A single curated alternate palette option if still desired later

### Communication Improvements

- Automated family notification when a memorial is approved
- Delivery email containing:
  - primary memorial URL
  - backup memorial URL
  - export archive link

## Recommended Execution Order

If we want the shortest path to launch, the next sequence should be:

1. `henzi.org` header/footer/nav integration and final URL structure
2. Real Turnstile, private memorial option, and durable rate limiting
3. Primary hosting + GitHub Pages mirror + Wayback preservation verification
4. Add the Lifeboat registry/footer architecture for multi-point mirrors
5. Alternate/backup URL handling and family-delivery wording
6. Remove or explicitly de-scope runtime-only interactivity that conflicts with static publishing
7. End-to-end QA and go-live checklist completion
8. Template/content polish and print review

## Henzi.org Fold-In Notes

This memorial system should now be treated as a feature area within `henzi.org`, not as a separate standalone branded site.

That means the roadmap should assume:

- public-facing navigation comes from `henzi.org`
- brand hierarchy comes from `henzi.org`
- public entry points should be discoverable from the main site
- deployment/publishing needs to fit the larger site’s hosting model
- memorial templates themselves can keep their distinct obituary styling, but the surrounding shell should still feel unmistakably like Henzi
- the public result should still be static even if the authoring/moderation workflow uses the app and database behind the scenes
