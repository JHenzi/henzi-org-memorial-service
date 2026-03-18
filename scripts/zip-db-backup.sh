#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [[ ! -f ".env" ]]; then
  echo "Missing .env file. Copy .env.example to .env first." >&2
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
RAW_DIR="${BACKUP_ROOT}/database/raw"
ZIP_DIR="${BACKUP_ROOT}/database/zip"

mkdir -p "$RAW_DIR" "$ZIP_DIR"

if [[ $# -gt 0 ]]; then
  SOURCE_PATH="$1"
else
  SOURCE_PATH="$(ls -1t "${RAW_DIR}"/*.dump 2>/dev/null | head -n 1)"
fi

if [[ -z "${SOURCE_PATH:-}" || ! -f "${SOURCE_PATH}" ]]; then
  echo "No database dump found to zip." >&2
  exit 1
fi

BASENAME="$(basename "${SOURCE_PATH}" .dump)"
ZIP_ARCHIVE_PATH="${ZIP_DIR}/${BASENAME}.zip"

echo "Zipping ${SOURCE_PATH} to ${ZIP_ARCHIVE_PATH}"
zip -j "$ZIP_ARCHIVE_PATH" "$SOURCE_PATH" >/dev/null

echo "Zip archive ready: ${ZIP_ARCHIVE_PATH}"
