#!/usr/bin/env bash

set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LOCAL_CARGO_HOME="$PROJECT_ROOT/.cargo-mainstage"
LOCAL_RUSTUP_HOME="$PROJECT_ROOT/.rustup-mainstage"

if [[ -x "$LOCAL_CARGO_HOME/bin/cargo" ]]; then
  export CARGO_HOME="$LOCAL_CARGO_HOME"
  export RUSTUP_HOME="$LOCAL_RUSTUP_HOME"
  export PATH="$LOCAL_CARGO_HOME/bin:$PATH"
fi

if ! command -v cargo >/dev/null 2>&1; then
  echo "Rust/Cargo is required to package Mainstage for macOS." >&2
  exit 1
fi

export CI=true

cd "$PROJECT_ROOT"
pnpm tauri build --bundles app

SOURCE_APP="$PROJECT_ROOT/src-tauri/target/release/bundle/macos/Mainstage.app"
REVIEW_APP="$PROJECT_ROOT/dist/Mainstage.app"

if [[ ! -d "$SOURCE_APP" ]]; then
  echo "Tauri did not produce the expected application at $SOURCE_APP" >&2
  exit 1
fi

rm -rf "$REVIEW_APP"
ditto "$SOURCE_APP" "$REVIEW_APP"
codesign --force --deep --sign - "$REVIEW_APP"
codesign --verify --deep --strict "$REVIEW_APP"

echo "Review build ready: $REVIEW_APP"
