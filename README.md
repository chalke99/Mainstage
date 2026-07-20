# Mainstage

An AI-powered preparation environment for DJs.

## Sprint 1A

This foundation includes the Tauri v2 desktop shell, React application, typed routes, Zustand UI preferences, shadcn-style primitives, responsive layout, and dark/light design tokens.

It intentionally contains no AI, database, music connector, Rekordbox, or export functionality.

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
