#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

HARD_RESET="false"

for arg in "$@"; do
  case "$arg" in
    --hard-db)
      HARD_RESET="true"
      ;;
    *)
      echo "Unknown argument: $arg" >&2
      echo "Usage: ./scripts/reset-local-state.sh [--hard-db]" >&2
      exit 1
      ;;
  esac
done

if [[ ! -f ".env" ]]; then
  echo "Missing .env file. Copy .env.example to .env first." >&2
  exit 1
fi

set -a
source ./.env
set +a

POSTGRES_DB="${POSTGRES_DB:-memorial_service}"
POSTGRES_USER="${POSTGRES_USER:-postgres}"

require_command() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "$1 is required for this script." >&2
    exit 1
  fi
}

clear_directory() {
  local dir="$1"
  mkdir -p "$dir"
  find "$dir" -mindepth 1 -maxdepth 1 -exec rm -rf {} +
}

require_command docker

if [[ "$HARD_RESET" == "true" ]]; then
  echo "Performing hard local reset..."
  docker compose down
  rm -rf data/postgres
  docker compose up -d db
  until docker compose exec -T db pg_isready -U "$POSTGRES_USER" -d "$POSTGRES_DB" >/dev/null 2>&1; do
    sleep 1
  done
  npm run db:push >/dev/null
else
  echo "Performing content-only local reset..."
  docker compose up -d db >/dev/null
  until docker compose exec -T db pg_isready -U "$POSTGRES_USER" -d "$POSTGRES_DB" >/dev/null 2>&1; do
    sleep 1
  done
  docker compose exec -T db psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" <<'SQL'
TRUNCATE TABLE
  candle_events,
  publication_exports,
  publication_targets,
  publications,
  submissions,
  image_assets,
  audit_logs
RESTART IDENTITY CASCADE;
SQL
fi

clear_directory "data/generated"
clear_directory "data/exports"
clear_directory "data/github-pages-worktree"
clear_directory "data/uploads/originals"
clear_directory "data/uploads/processed"

echo
echo "Local memorial test state has been reset."
echo "- Admin users were preserved."
echo "- Memorial submissions/publications were cleared."
echo "- Generated static files, exports, and upload artifacts were removed."
if [[ "$HARD_RESET" == "true" ]]; then
  echo "- PostgreSQL data directory was recreated from scratch."
fi
