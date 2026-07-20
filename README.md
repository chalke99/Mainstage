# Mainstage

An AI-powered preparation environment for DJs.

## Sprint 1B

The project includes the Tauri v2 desktop shell, React application, typed routes, Zustand state, shadcn-style primitives, responsive layout, and dark/light design tokens.

Sprint 1B adds a connected interactive demonstration: mock Rekordbox onboarding, a 60-track mock collection, editable event brief, deterministic six-phase performance plan, local adjustments, and simulated export confirmation.

It intentionally contains no AI, database, real music connector, Rekordbox parsing, filesystem access, or real export functionality.

## Launch the founder review

No JavaScript or Rust development environment is required to review the packaged milestone.

1. Open the project folder in Finder.
2. Open `dist`.
3. Double-click `Mainstage.app`.

The current build is compiled for Apple Silicon Macs. It is locally ad-hoc signed and has been launch-verified on the build machine. Begin at Welcome.

See [FOUNDER_REVIEW.md](./FOUNDER_REVIEW.md) for the product walkthrough and feedback prompts.

## Developer setup

Only contributors producing a new build need:

- Node.js 20 or newer
- pnpm 10 or newer
- Rust installed through rustup
- The platform prerequisites from the Tauri v2 setup guide
- On macOS, Xcode Command Line Tools

```sh
pnpm install
pnpm tauri dev
```

No environment variables are currently used.

## Produce the macOS review build

Run:

```sh
pnpm package:macos
```

This compiles the application, creates the canonical Tauri bundle at `src-tauri/target/release/bundle/macos/Mainstage.app`, copies the reviewable application to `dist/Mainstage.app`, applies a local ad-hoc signature, and verifies the bundle.

The web-only production build remains available for engineering checks:

```sh
pnpm build
```

See `ARCHITECTURE.md` for folder boundaries and architectural decisions.
