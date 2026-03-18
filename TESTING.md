# Testing Guide

This document is the practical guide for running the memorial workflow end to end, previewing the static output, and resetting local test data afterward.

The goal is to make testing realistic, but easy to clean up.

## Local Test Modes

Use these modes depending on what you are trying to validate.

### Full Workflow

Use this when you want to test:

- submit
- admin review
- approve/reject
- static publication
- export generation

Command:

```bash
npm run local:test
```

This starts the authoring/admin app and the local PostgreSQL dependency.

Primary local URLs:

- authoring app: `http://localhost:${APP_PORT}`
- submit page: `http://localhost:${APP_PORT}/submit`
- admin login: `http://localhost:${APP_PORT}/admin/login`

### Static Output Preview

Use this when you want to inspect the generated flat-file memorial output after approval.

Command:

```bash
npm run local:static
```

That serves `data/generated` directly so you can preview the generated memorial as a static site:

- `http://localhost:${STATIC_PREVIEW_PORT}/memorials/<slug>/`

This is the closest local approximation of the public static hosting model.

## Recommended End-to-End Test Flow

Run this flow before each meaningful UI or publication review.

### 1. Start the local stack

```bash
npm run local:test
```

If you are using Docker dev instead:

```bash
npm run docker:dev
docker compose exec web npm run db:push
```

### 2. Submit a memorial

Go to:

- `http://localhost:${APP_PORT}/submit`

Test at least these cases:

- one photo, with crop
- no photo
- short content
- fuller content
- each of the four templates

### 3. Review in admin

Go to:

- `http://localhost:${APP_PORT}/admin/login`

Then:

- open the submission
- approve it
- copy the generated primary URL
- confirm export and backup status

### 4. Verify the published memorial

Check:

- the in-app memorial route
- the generated static file output
- the export archive

Use:

```bash
npm run local:static
```

Then open:

- `http://localhost:${STATIC_PREVIEW_PORT}/memorials/<slug>/`

### 5. Review the export archive

Check:

- `data/exports`

Unzip the exported memorial and confirm it opens as a standalone memorial page without relying on runtime APIs.

## Quick Reset Between Test Runs

Use the content reset when you want to wipe memorial test data but keep your admin access and local setup intact.

Command:

```bash
npm run local:reset
```

This does all of the following:

- preserves `admin_users`
- clears memorial submissions/publications from PostgreSQL
- removes generated memorial files
- removes export archives
- removes GitHub Pages worktree output
- removes uploaded originals and processed images

Use this after a test round when you want a clean slate for another local review.

## Hard Reset

Use the hard reset only when you want to recreate the local database volume from scratch.

Command:

```bash
npm run local:reset:hard
```

This additionally:

- shuts down the local database container
- deletes `data/postgres`
- recreates the database
- reapplies the schema

This is heavier and should usually not be necessary for normal UI reviews.

## Suggested Manual QA Matrix

Before a public pilot, test at least:

- all four templates with no photo
- all four templates with one portrait photo
- mobile-width builder behavior
- mobile memorial view and share behavior
- export archive generation
- publish/unpublish/republish behavior
- backup URL generation when configured
- date display correctness
- private memorial behavior once implemented

## Temporary Public Trial Recommendation

The safest next public-feedback step is a limited pilot on a temporary Henzi page, not a full launch.

Recommended approach:

- put the builder behind a temporary Henzi-linked page or clearly marked pilot page
- keep moderation manual
- collect feedback from a small invited group first
- publish only a handful of sample or consented memorials during the pilot
- track feedback on:
  - emotional tone
  - ease of writing
  - template preference
  - mobile experience
  - share/export clarity
  - whether the page feels worthy of the child being honored

## Before Opening The Pilot

Try to have these in place first:

- real Turnstile
- durable rate limiting
- private/noindex behavior
- primary static hosting verified
- backup URL handling decided
- easy reset routine for internal testing
- basic smoke test checklist completed
