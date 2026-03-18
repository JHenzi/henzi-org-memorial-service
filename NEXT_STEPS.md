# Next Steps

This document turns the broader planning set into an execution-focused view of what should happen next, what can wait, and what the recommended path to go-live looks like.

It is based on:

- [IMPLEMENTATION_STATUS.md](/Users/joe/Local%20Development/memorial-service/IMPLEMENTATION_STATUS.md)
- [ROADMAP.md](/Users/joe/Local%20Development/memorial-service/ROADMAP.md)
- [GO_LIVE_CHECKLIST.md](/Users/joe/Local%20Development/memorial-service/GO_LIVE_CHECKLIST.md)
- [TESTING.md](/Users/joe/Local%20Development/memorial-service/TESTING.md)
- [Mirroring.md](/Users/joe/Local%20Development/memorial-service/Mirroring.md)

## Current Reality

The memorial system already has a usable core:

- families can draft and submit a memorial
- admins can review and approve it
- approved memorials generate static output
- export archives can be produced
- GitHub Pages mirroring exists as a hook

The main shift now is not "build the whole thing."
It is:

- harden the static-first publishing model
- fold the experience into `henzi.org`
- close the privacy and preservation gaps
- test it like a real public product

## WSJF Prioritization

Scoring model:

- Business Value: `1-10`
- Time Criticality: `1-10`
- Risk Reduction / Opportunity Enablement: `1-10`
- Job Size: `1-10`
- WSJF = `(Business Value + Time Criticality + Risk Reduction) / Job Size`

Higher WSJF should generally be done sooner.

| Rank | Item | BV | TC | RR/OE | JS | WSJF | Why it matters now |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `Mark as private` + `noindex` + directory exclusion rules | 10 | 10 | 10 | 4 | 7.5 | This is a trust feature, not a nice-to-have. It affects publication, mirroring, indexing, and the future directory. |
| 2 | Fold the public experience into `henzi.org` shell/nav/URL structure | 10 | 9 | 9 | 4 | 7.0 | This changes how the feature is discovered, trusted, and piloted. It should happen before public exposure. |
| 3 | Real Turnstile + durable rate limiting | 9 | 9 | 10 | 4 | 7.0 | The current dev-bypass/in-memory setup is not suitable for a real pilot or live traffic. |
| 4 | Static memorial directory: `/memorials/index.html` + `registry.json` + client-side search | 9 | 8 | 10 | 5 | 5.4 | This becomes the archive entry point and strengthens the static-first model. |
| 5 | Primary hosting + GitHub Pages mirror + alternate URL policy | 10 | 9 | 9 | 6 | 4.7 | The publication story is incomplete until primary, backup, and family-facing URL behavior are fully tested. |
| 6 | Automated smoke tests for submit → approve → publish → export | 8 | 8 | 9 | 5 | 5.0 | This reduces fear around changes and makes launch rehearsal repeatable. |
| 7 | Final template polish with real memorial sample content | 9 | 8 | 7 | 5 | 4.8 | The emotional quality matters a lot before inviting real users. |
| 8 | OG image wiring + social preview QA | 7 | 6 | 7 | 3 | 6.7 | Small job, visible outcome, and useful before external sharing. |
| 9 | Wayback workflow + registry/Lifeboat follow-through | 8 | 6 | 9 | 6 | 3.8 | Important to preservation, but can follow once primary and GitHub mirror flows are stable. |
| 10 | Temp Henzi pilot page + feedback loop | 9 | 8 | 7 | 5 | 4.8 | This is the bridge between internal confidence and broader launch. It should start once the trust/safety basics are in place. |
| 11 | Print QA and exported memorial QA | 7 | 6 | 6 | 4 | 4.8 | Important, but not the first blocker if the static hosting/privacy path is still unsettled. |
| 12 | S3/CDN storage backend | 5 | 3 | 6 | 6 | 2.3 | Valuable later, but not necessary for the first static-first launch. |

## Recommended Work Sequence

This is the recommended order for the next few phases.

### Phase 1: Launch-Critical Trust And Product Framing

Do these first:

1. Implement `Mark as private`
2. Add `noindex` behavior for private memorials
3. Decide and implement private memorial behavior for:
   - GitHub Pages mirroring
   - `registry.json`
   - directory visibility
   - export handling
4. Replace `dev-bypass` with real Turnstile
5. Replace in-memory rate limiting with a durable store
6. Remove or fully de-scope the candle interaction from launch
7. Fold the public-facing shell into `henzi.org`

Reason:

These changes define whether the product is safe, trustworthy, and aligned with the actual mission before more public testing happens.

### Phase 2: Static Discovery And Publication Reliability

Then build the static archive/discovery layer:

1. Generate `registry.json`
2. Generate `/memorials/index.html`
3. Add client-side directory search
4. Add recent memorial card rendering
5. Add the archive-status footer
6. Ensure all directory assets use relative paths
7. Verify primary hosting and GitHub Pages mirror behavior end to end
8. Decide how families receive alternate and backup URLs
9. Wire published memorial metadata to generated `og.png`

Reason:

This is where the product starts behaving like the preservation system it wants to be, not just a form plus a static page generator.

### Phase 3: Quality And Launch Rehearsal

Then tighten quality before broader exposure:

1. Final template polish with real sample content
2. Mobile share QA
3. Export archive QA
4. Print QA
5. Automated smoke tests for:
   - submit
   - approve
   - publish
   - export
   - mirror
6. Backup and restore validation
7. Manual smoke pass using [TESTING.md](/Users/joe/Local%20Development/memorial-service/TESTING.md)

Reason:

This is the difference between "it works on our machines" and "we are comfortable letting families touch it."

### Phase 4: Temporary Henzi Pilot

Then run a controlled public trial:

1. Put the experience on a temporary Henzi page
2. Use a real Henzi entry point or CTA
3. Keep moderation manual
4. Invite a small initial group
5. Collect feedback on:
   - emotional tone
   - ease of use
   - template quality
   - trust in privacy/preservation
   - mobile behavior
   - clarity of share/export/backup links
6. Triage feedback into:
   - must-fix before launch
   - should-fix soon after launch
   - later enhancements

## Go-Live Path

The recommended path to go live is:

### Step 1: Internal Hardening

Complete:

- Henzi integration basics
- private memorial behavior
- Turnstile
- durable rate limiting
- candle de-scope

### Step 2: Static Publishing Hardening

Complete:

- verified primary static host
- verified GitHub Pages mirror
- stable alternate URL strategy
- export validation
- OG metadata fix

### Step 3: Static Directory Launch Readiness

Complete:

- `registry.json`
- `/memorials/index.html`
- client-side search
- private memorial exclusion logic
- quiet archive footer

### Step 4: Quality Pass

Complete:

- template polish
- mobile QA
- no-photo and photo QA
- print/export QA
- backup/restore QA
- smoke tests

### Step 5: Temporary Pilot

Complete:

- temp Henzi URL
- invited user group
- clear feedback path
- pilot review cycle

### Step 6: Broader Launch

Launch after:

- pilot blockers are addressed
- static hosting path is proven
- preservation flow is documented
- backup links and privacy behavior are clear

## What Does Not Need To Block First Launch

These should stay out of the critical path unless requirements change:

- S3-compatible storage
- CDN-backed delivery
- advanced admin queue filters
- request-revision workflow
- autosave/draft recovery
- template thumbnail gallery
- broader Lifeboat expansion beyond GitHub + Wayback planning

## Recommended Immediate Next 5 Tasks

If work starts today, the next five tasks should be:

1. Implement `Mark as private` and define how private memorials behave in publication, mirroring, and directory inclusion.
2. Replace `dev-bypass` with real Turnstile and durable rate limiting.
3. Fold `/`, `/submit`, and memorial pages into a real `henzi.org` shell and URL strategy.
4. Build `registry.json` plus `/memorials/index.html` with client-side search.
5. Verify primary static hosting, GitHub Pages mirror behavior, and family-facing backup/export link handling end to end.

## Decision Points Still Open

These decisions should be made explicitly before go-live:

- Do private memorials get mirrored to GitHub Pages at all?
- Do private memorials appear in `registry.json`, or are they excluded entirely?
- Do public memorial pages show the backup URL directly, or only through family communications?
- Do published memorial pages use full Henzi chrome or a reduced memorial shell?
- Is Wayback archival manual at first, or part of the publish workflow?

## Launch Standard

The memorial system is ready to go live when all of the following are true:

- it feels like part of `henzi.org`
- families can publish and export without confusion
- privacy behavior is explicit and trustworthy
- the memorial output is truly static and portable
- backup/mirror behavior is documented and working
- the archive directory works without the app runtime
- the team can test, reset, back up, and restore with confidence
