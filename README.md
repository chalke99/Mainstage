# Mainstage

An AI-powered preparation environment for DJs.

## Sprint 1B

The project includes the Tauri v2 desktop shell, React application, typed routes, Zustand state, shadcn-style primitives, responsive layout, and dark/light design tokens.

Sprint 1B adds a connected interactive demonstration: mock Rekordbox onboarding, a 60-track mock collection, editable event brief, deterministic six-phase performance plan, local adjustments, and simulated export confirmation.

It intentionally contains no AI, database, real music connector, Rekordbox parsing, filesystem access, or real export functionality.

## Run the founder review

The quickest route requires:

- Node.js 20 or newer
- pnpm 10 or newer

```sh
pnpm install
pnpm dev
```

Open [http://localhost:1420](http://localhost:1420) and begin at Welcome. No environment variables or external accounts are required.

See [FOUNDER_REVIEW.md](./FOUNDER_REVIEW.md) for the product walkthrough and feedback prompts.

## Desktop application

Running the native shell additionally requires:

- Rust installed through rustup
- The platform prerequisites from the Tauri v2 setup guide
- On macOS, Xcode Command Line Tools

```sh
pnpm install
pnpm tauri dev
```

## Production builds

Build the web application:

```sh
pnpm build
pnpm preview
```

Build the native application and installer:

```sh
pnpm tauri build
```

No environment variables are currently used. See `ARCHITECTURE.md` for folder boundaries and architectural decisions.
