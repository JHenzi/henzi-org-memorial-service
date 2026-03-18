#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

MODE="${1:-app}"

if [[ ! -f ".env" ]]; then
  echo "Missing .env file. Copy .env.example to .env first." >&2
  exit 1
fi

set -a
source ./.env
set +a

APP_PORT="${APP_PORT:-3301}"
STATIC_PREVIEW_PORT="${STATIC_PREVIEW_PORT:-4301}"

require_command() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "$1 is required for this script." >&2
    exit 1
  fi
}

run_app_mode() {
  require_command docker
  require_command npm

  echo "Starting PostgreSQL container..."
  docker compose up -d db

  if [[ ! -d "node_modules" ]]; then
    echo "Installing dependencies..."
    npm install
  fi

  echo "Applying database schema..."
  npm run db:push

  echo
  echo "Local app test server"
  echo "App URL: http://localhost:${APP_PORT}"
  echo "Submit flow: http://localhost:${APP_PORT}/submit"
  echo "Admin login: http://localhost:${APP_PORT}/admin/login"
  echo
  echo "Press Ctrl+C to stop the app server. The database container will keep running."
  echo

  exec npm run dev -- --hostname 0.0.0.0 --port "${APP_PORT}"
}

run_static_mode() {
  require_command python3

  STATIC_ROOT="data/generated"

  if [[ ! -d "${STATIC_ROOT}" ]]; then
    echo "No generated static output found at ${STATIC_ROOT}." >&2
    echo "Publish at least one memorial first, then run this again." >&2
    exit 1
  fi

  echo
  echo "Static memorial preview server"
  echo "Serving generated artifacts from ${STATIC_ROOT}"
  echo "Preview root: http://localhost:${STATIC_PREVIEW_PORT}"
  echo "Memorials path: http://localhost:${STATIC_PREVIEW_PORT}/memorials/<slug>/"
  echo
  echo "Press Ctrl+C to stop the static preview server."
  echo

  exec python3 -m http.server "${STATIC_PREVIEW_PORT}" --directory "${STATIC_ROOT}"
}

case "${MODE}" in
  app)
    run_app_mode
    ;;
  static)
    run_static_mode
    ;;
  *)
    echo "Unknown mode: ${MODE}" >&2
    echo "Usage: ./scripts/local-server.sh [app|static]" >&2
    exit 1
    ;;
esac
