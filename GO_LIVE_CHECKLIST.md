# Go-Live Checklist

This checklist is for launch readiness.

It should be treated as the working list of items we want complete before the memorial system is considered ready for public use.

## Product Integration

- [ ] Audit the current `henzi.org` header, footer, navigation, branding, and page-shell patterns
- [ ] Decide where the memorial service lives in the `henzi.org` site structure
- [ ] Add memorial entry points into the real `henzi.org` navigation
- [ ] Replace standalone public app chrome with `henzi.org` header/footer patterns
- [ ] Make sure `/`, `/submit`, and published memorial pages feel like part of the larger Henzi site
- [ ] Confirm the home/landing page copy and calls to action match the real `henzi.org` product behavior
- [ ] Decide whether published memorial pages use full-site chrome or a reduced Henzi-branded memorial shell

## Submission Flow

- [ ] Replace the `dev-bypass` Turnstile shortcut with the real client-side widget
- [ ] Verify production Turnstile tokens are validated correctly server-side
- [ ] Add and verify a `Mark as private` memorial option
- [ ] Define private memorial behavior as `noindex` and direct-link sharing only
- [ ] Test submission with one photo
- [ ] Test submission with no photo
- [ ] Test upload replacement and crop flow
- [ ] Test validation errors for required fields and bad uploads

## Memorial Templates

- [ ] QA `Ethereal & Soft`
- [ ] QA `Classic & Timeless`
- [ ] QA `Whimsical & Bright`
- [ ] QA `Nature-Inspired`
- [ ] Validate all four templates with real memorial content
- [ ] Validate all four templates with short/minimal content
- [ ] Validate all four templates with no photo
- [ ] Validate all four templates with a portrait photo

## Public Memorial Experience

- [ ] Verify native mobile share on supported phones
- [ ] Verify copy-link fallback on unsupported browsers
- [ ] Verify QR code download works
- [ ] Verify export archive download works
- [ ] Remove candle interaction from launch scope or explicitly confirm it belongs in the static-first model
- [ ] Confirm backup/alternate memorial messaging is clear to families

## Publication And Hosting

- [ ] Confirm the database is treated as an authoring/moderation tool, not the canonical public memorial
- [ ] Confirm how memorial pages will publish within the larger `henzi.org` hosting/deployment model
- [ ] Verify the primary static hosting output end to end
- [ ] Verify generated memorial pages can be hosted without the app runtime
- [ ] Verify all required assets are included in generated memorial output
- [ ] Verify published memorial URLs are stable
- [ ] Verify unpublished memorials are removed correctly

## Static Directory And Search

- [ ] Generate `/memorials/index.html` as a static archive entry page
- [ ] Generate and validate `registry.json` as the directory sidecar source of truth
- [ ] Implement client-side memorial search by name and optional location
- [ ] Render recent memorial cards with thumbnail, years, and permalink
- [ ] Confirm the directory works with no app server or SQL dependency
- [ ] Confirm directory CSS/JS/JSON assets use relative paths for portability
- [ ] Confirm directory thumbnails lazy-load cleanly
- [ ] Add and QA the archive-status footer
- [ ] Decide whether private memorials are excluded from the directory entirely
- [ ] Confirm directory indexing/search behavior matches privacy rules

## GitHub Pages Mirror

- [ ] Verify GitHub Pages deployment works with real repo/branch configuration
- [ ] Verify the mirrored memorial URL format is correct
- [ ] Verify the backup memorial renders without depending on the primary site
- [ ] Verify `canonical` points to the primary memorial URL
- [ ] Verify the backup copy includes `noindex`
- [ ] Decide whether private memorials are mirrored to GitHub Pages or excluded from that backup path
- [ ] Decide how families receive the backup URL
- [ ] Verify admin “family delivery” text includes correct primary, backup, and export links

## Alternate And Backup URL Handling

- [ ] Decide whether the public memorial page should surface the backup URL directly
- [ ] If not public, document that the backup URL is delivered through admin/family communications
- [ ] Confirm primary URL remains the canonical URL everywhere
- [ ] Confirm QR codes point to the correct primary memorial URL
- [ ] Confirm exported memorial content does not point users to broken runtime-only routes

## Preservation

- [ ] Define the Wayback Machine archival process for public memorials
- [ ] Decide whether archival is manual, queued, or automated
- [ ] Document which memorials are eligible for Wayback archival
- [ ] Confirm exported memorial packages are complete enough for long-term preservation

## Admin And Moderation

- [ ] Verify admin login in a production-like environment
- [ ] Verify approve flow creates primary publish, backup publish, and export archive
- [ ] Verify reject flow does not create public output
- [ ] Verify unpublish removes public availability
- [ ] Verify republish restores availability
- [ ] Add moderator notes or explicitly defer them for post-launch

## OG / Social Sharing

- [ ] Update published memorial metadata to point to generated `og.png`
- [ ] Validate OG cards on Facebook/X/link-preview tools
- [ ] Confirm the child’s name and memorial image appear correctly in previews

## Print And Export

- [ ] Open export archives locally and verify the memorial works as a standalone package
- [ ] Print each template from a browser and review layout quality
- [ ] Confirm QR and service details remain readable in print
- [ ] Confirm no-photo memorials still print well

## Operations

- [ ] Replace in-memory rate limiting with a durable store
- [ ] Confirm backup scripts run successfully in the real environment
- [ ] Automate nightly backups or document the manual routine
- [ ] Write restore steps
- [ ] Test restoring from backup
- [ ] Confirm production env vars and secrets are in place

## Testing

- [ ] Add automated smoke tests for submit → approve → publish
- [ ] Add coverage for export generation
- [ ] Add coverage for GitHub Pages mirror generation
- [ ] Add coverage for backup canonical/noindex behavior
- [ ] Add CI checks for typecheck, lint, build, and tests
- [ ] Use [TESTING.md](/Users/joe/Local%20Development/memorial-service/TESTING.md) to run a full manual smoke pass
- [ ] Verify `npm run local:reset` cleans up memorial test results without removing admin access
- [ ] Verify `npm run local:reset:hard` recreates the database cleanly when needed

## Temporary Pilot

- [ ] Decide the temporary `henzi.org` pilot URL
- [ ] Add the memorial pilot into an appropriate Henzi navigation or CTA surface
- [ ] Clearly label the page as a pilot/feedback experience if appropriate
- [ ] Decide how invited users will submit feedback
- [ ] Run a small invited-user pilot before broader exposure
- [ ] Review pilot feedback and turn it into a prioritized fix list

## Final Launch Sign-Off

- [ ] Memorial pages are properly folded into `henzi.org` navigation and branding
- [ ] Submission flow is protected and production-ready
- [ ] Private memorial behavior is implemented and documented
- [ ] Primary hosting is working
- [ ] GitHub Pages backup hosting is working
- [ ] Preservation workflow is defined for GitHub + Wayback + family export
- [ ] Alternate/backup URL handling is decided and documented
- [ ] Exports work
- [ ] Mobile share works
- [ ] Backups and restore are verified
- [ ] Go-live smoke test passes
