# Mainstage

An AI-powered preparation environment for DJs.

## Sprint 2 — Mainstage Starts Thinking

The project includes the Tauri v2 desktop shell, React application, typed routes, Zustand state, shadcn-style primitives, responsive layout, and dark/light design tokens.

Sprint 2 establishes Mainstage's first intelligence-shaped interaction: the DJ describes a performance naturally, Mainstage deterministically interprets it into an editable brief, and that brief drives a six-phase Performance Strategy.

Sprint 2B adds deterministic musical judgement: Mainstage audits the verified library, identifies a preparation gap, ranks all cached discovery releases, and explains why only three deserve attention. The narrow GPT-5.6 review can then challenge that judgement without changing it. Press **⌘⇧D** to inspect the evidence and verdict comparison.

It intentionally contains no database, real music connector, Rekordbox parsing, filesystem access, or real export functionality. Sprint 2A adds a small, dated snapshot of genuine Beatport releases behind a source-neutral discovery boundary.

## Launch the founder review

No JavaScript or Rust development environment is required to review the packaged milestone.

1. Open the project folder in Finder.
2. Open `dist`.
3. Double-click `Mainstage.app`.

The current build is compiled for Apple Silicon Macs. It is locally ad-hoc signed and has been launch-verified on the build machine. On first launch, choose **Begin** from the opening scene. Mainstage remembers that choice for version 0.2 so returning DJs go directly to their workspace.

To restore the opening scene for a competition demonstration, press **⌘⇧D** and choose **Reset opening scene**.

A 30-second visual walkthrough is available at `demo/Mainstage-Build-Week-Demo.mp4`. Rebuild it from the captured milestone frames with `scripts/create-demo-video.sh`.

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

`OPENAI_API_KEY` is optional. Without it, Mainstage continues with deterministic judgement and clearly reports that AI review is unavailable. The key is read only by the native application process and is never bundled into the React application.

For a Finder-launched review session on macOS, make the key available to GUI applications before opening Mainstage:

```sh
read -s MAINSTAGE_REVIEW_KEY
launchctl setenv OPENAI_API_KEY "$MAINSTAGE_REVIEW_KEY"
unset MAINSTAGE_REVIEW_KEY
```

After the review, remove it from the GUI session with `launchctl unsetenv OPENAI_API_KEY`.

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

See `DISCOVERY.md` for snapshot provenance, refresh, validation, and provider-extension guidance.

See `JUDGEMENT.md` for deterministic scoring, limitations, and the Developer Panel contract.
