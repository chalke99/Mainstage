# Mainstage

An AI-powered preparation environment for DJs.

## Sprint 1B

The project includes the Tauri v2 desktop shell, React application, typed routes, Zustand state, shadcn-style primitives, responsive layout, and dark/light design tokens.

Sprint 1B adds a connected interactive demonstration: mock Rekordbox onboarding, a 60-track mock collection, editable event brief, deterministic six-phase performance plan, local adjustments, and simulated export confirmation.

It intentionally contains no AI, database, real music connector, Rekordbox parsing, filesystem access, or real export functionality.

## Development

Prerequisites: Node.js, pnpm, Rust, and the platform dependencies required by Tauri v2.

```sh
pnpm install
pnpm dev
pnpm tauri dev
pnpm build
pnpm tauri build
```

See `ARCHITECTURE.md` for folder boundaries and architectural decisions.
