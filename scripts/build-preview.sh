#!/usr/bin/env bash
# Builds a static, non-indexed preview of the site into ./out for GitHub Pages.
# Usage: [NOINDEX=0] scripts/build-preview.sh [/base-path]   (default: /notary)
# NOINDEX=0 builds a version Google may index (the live site since 2026-12-08).
# The contact API cannot be part of a static export, so it is moved aside for
# the build and always restored afterwards.
set -euo pipefail
BASE="${1-/notary}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
STASH="$(mktemp -d)"
mv app/api "$STASH/api"
trap 'mv "$STASH/api" app/api; rm -rf "$STASH"' EXIT

rm -rf out .next
STATIC_PREVIEW=1 NEXT_PUBLIC_BASE_PATH="$BASE" NEXT_PUBLIC_NOINDEX="${NOINDEX-1}" npx next build
touch out/.nojekyll
echo "Preview built in $ROOT/out (base path $BASE)"
