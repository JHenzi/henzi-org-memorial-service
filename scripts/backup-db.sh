#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [[ ! -f ".env" ]]; then
  echo "Missing .env file. Copy .env.example to .env first." >&2
  exit 1
fi

if ! command -v docker >/dev/null 2>&1; then
  echo "docker is required to run this backup script." >&2
  exit 1
fi

if ! command -v zip >/dev/null 2>&1; then
  echo "zip is required to package the database archive." >&2
  exit 1
fi

set -a
source ./.env
set +a

BACKUP_ROOT="${BACKUP_ROOT:-./data/backups}"
DB_NAME="${POSTGRES_DB:-memorial_service}"
DB_USER="${POSTGRES_USER:-postgres}"
RAW_DIR="${BACKUP_ROOT}/database/raw"
ZIP_DIR="${BACKUP_ROOT}/database/zip"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
ARCHIVE_BASENAME="${DB_NAME}-${TIMESTAMP}"
RAW_ARCHIVE_PATH="${RAW_DIR}/${ARCHIVE_BASENAME}.dump"
ZIP_ARCHIVE_PATH="${ZIP_DIR}/${ARCHIVE_BASENAME}.zip"

mkdir -p "$RAW_DIR" "$ZIP_DIR"

echo "Creating database archive at ${RAW_ARCHIVE_PATH}"
docker compose exec -T db \
  pg_dump \
  --format=custom \
  --no-owner \
  --no-privileges \
  --username "$DB_USER" \
  "$DB_NAME" > "$RAW_ARCHIVE_PATH"

echo "Zipping archive to ${ZIP_ARCHIVE_PATH}"
zip -j "$ZIP_ARCHIVE_PATH" "$RAW_ARCHIVE_PATH" >/dev/null

echo "Database backup complete."
echo "Raw archive: ${RAW_ARCHIVE_PATH}"
echo "Zip archive: ${ZIP_ARCHIVE_PATH}"
