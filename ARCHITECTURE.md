# Mainstage application architecture

Sprint 1A establishes a desktop application foundation without implementing music, AI, persistence, connectors, or export.

## Decisions

### Feature-first UI structure

User-facing screens live under `src/features/<feature>`. A feature owns its page-level UI and can later own feature-specific components, state, and tests. Shared visual primitives remain under `src/components`.

### Source-neutral domain

Business language lives under `src/domain`. It has no dependency on React, Tauri, or a music vendor. Vendor-specific models must remain behind future connector boundaries.

### Explicit boundaries

- `src/app`: application composition and routing.
- `src/components`: reusable layout and shadcn-style UI primitives.
- `src/features`: user-facing product areas.
- `src/stores`: cross-feature application state. Zustand currently owns only theme and navigation preferences.
- `src/domain`: source-neutral business models.
- `src/services`: future application service coordination.
- `src/ai`: reserved AI boundary governed by the AI Behaviour Specification.
- `src/connectors`: reserved music ecosystem boundary governed by Product Design Revision 2.
- `src-tauri`: desktop shell and future native capabilities.

### Local state discipline

State stays local to components unless multiple features or the application shell genuinely need it. Zustand is not a substitute for domain models, server state, or future persistence.

### Design tokens

Semantic CSS custom properties in `src/styles/globals.css` define colour roles for both themes. Components consume semantic Tailwind utilities rather than literal colours. Tailwind's spacing scale supplies a consistent 4px foundation; type uses restrained native system faces to keep the desktop package independent of remote font loading.

### Dark-first, not dark-only

Dark is the persisted default. Light theme uses the same semantic roles and hierarchy rather than being an inverted afterthought.

## Dependency policy

Dependencies are limited to the requested stack and the small utilities needed by shadcn-style components: Radix Slot, class variance authority, clsx, tailwind-merge, and Lucide icons. New dependencies require a specific product or maintenance justification.

## Sprint boundary

All current data is presentational placeholder content. Disabled controls mark future behaviour. No placeholder should be mistaken for a working AI, connector, database, or export integration.
