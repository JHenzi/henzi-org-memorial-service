# Memorial Service

Moderated child memorial obituary application built with Next.js, PostgreSQL, Drizzle, local disk publication, GitHub Pages backup publishing, and family export archives.

## Documentation

- [VISION.md](/Users/joe/Local%20Development/memorial-service/VISION.md)
- [DESIGN_GUIDANCE.md](/Users/joe/Local%20Development/memorial-service/DESIGN_GUIDANCE.md)
- [FEATURE_MAP.md](/Users/joe/Local%20Development/memorial-service/FEATURE_MAP.md)
- [IMPLEMENTATION_STATUS.md](/Users/joe/Local%20Development/memorial-service/IMPLEMENTATION_STATUS.md)

## What Is Implemented

- Public memorial submission flow at `/submit`
- Client-side photo upload plus crop framing
- Writing prompts and live authoring preview
- 10 obituary template options
- Structured service cards and memorial gathering sections
- ExampleSite-inspired builder flow with live preview while editing
- Admin login seeded from env credentials
- Admin submission queue and detail review
- Approve, reject, unpublish, and republish actions
- Publication snapshots stored in PostgreSQL
- Static memorial package generation on approval
- Primary publication artifact generation under `data/generated/memorials`
- GitHub Pages backup publishing hook
- Family export `.zip` generation under `data/exports`
- Public memorial route with share, QR, export, and candle actions
- Local asset and export serving routes for development/runtime fallback

## Current Status

See [IMPLEMENTATION_STATUS.md](/Users/joe/Local%20Development/memorial-service/IMPLEMENTATION_STATUS.md) for a repo-based breakdown of what is `COMPLETE`, `PARTIAL`, and `TODO`.

## Local Setup

1. Copy `.env.example` to `.env`
2. Review the port values in `.env`

- `APP_PORT` defaults to `3301`
- `STATIC_PREVIEW_PORT` defaults to `4301`
- `POSTGRES_PORT` defaults to `55432`

3. Start PostgreSQL:

```bash
docker compose up -d db
```

4. Install dependencies:

```bash
npm install
```

5. Apply the schema:

```bash
npm run db:push
```

6. Start the app:

```bash
npm run dev
```

The default admin login comes from:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

The admin user is created or refreshed automatically the first time the login route runs.

## Local Test Server

Run the full local authoring/moderation stack:

```bash
npm run local:test
```

This script will:

- start PostgreSQL with Docker Compose
- install dependencies if `node_modules` is missing
- apply the current schema with `npm run db:push`
- run the app on `APP_PORT`

If you want to preview the generated static memorial output the way a hosted static site would serve it:

```bash
npm run local:static
```

That serves `data/generated` on `STATIC_PREVIEW_PORT` so published memorials are reachable at:

```text
http://localhost:<STATIC_PREVIEW_PORT>/memorials/<slug>/
```

## Important Paths

- Local uploads: `data/uploads`
- Generated primary memorials: `data/generated/memorials`
- Generated backup-site worktree: `data/github-pages-worktree`
- Export archives: `data/exports`
- Database backups: `data/backups/database`
- SQL migrations: `drizzle`

## Docker Runtime

- `web` uses `restart: always`
- `db` uses `restart: always`
- Host ports come from `.env` rather than hardcoded defaults

## Database Backups

Create a new timestamped database archive and zip it:

```bash
npm run backup:db
```

Zip the latest raw database dump, or pass a specific `.dump` file:

```bash
npm run backup:db:zip
./scripts/zip-db-backup.sh ./data/backups/database/raw/memorial_service-YYYYMMDD-HHMMSS.dump
```

Backup output directories:

- `data/backups/database/raw`
- `data/backups/database/zip`

## GitHub Pages Backup

To enable backup publishing, set these env vars:

- `GITHUB_PAGES_REPO`
- `GITHUB_PAGES_BRANCH`
- `GITHUB_PAGES_BASE_URL`

If they are missing, the app still publishes the primary memorial and records the backup target as skipped/failed.

## Build Checks

- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Current Notes

- Turnstile accepts `dev-bypass` outside production so the form is usable locally.
- Rate limiting is currently in-memory and should move to Redis or durable storage later.
- Primary static memorials are generated on disk for Nginx/VPS serving, while the Next.js route remains available for direct app rendering and local development.
