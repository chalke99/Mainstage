# Mainstage application architecture

Sprint 1A established the desktop application foundation. Sprint 1B adds a mock-only interactive product journey without implementing AI, persistence, connectors, or export.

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

Sprint 1B keeps workflow state in a dedicated preparation store because the brief, mock import status, plan revisions, adjustments, and export simulation must survive route navigation. Transient loading choices, replacement selections, expanded details, and form drafts remain local to their screens.

### Replaceable mock boundary

The demonstration catalogue and deterministic plan fixture live under `src/mocks`. Components consume source-neutral domain models, not connector-shaped payloads. Future connector and AI work can replace these fixtures without rewriting the workflow UI or moving vendor concepts into the domain.

### Design tokens

Semantic CSS custom properties in `src/styles/globals.css` define colour roles for both themes. Components consume semantic Tailwind utilities rather than literal colours. Tailwind's spacing scale supplies a consistent 4px foundation; type uses restrained native system faces to keep the desktop package independent of remote font loading.

### Dark-first, not dark-only

Dark is the persisted default. Light theme uses the same semantic roles and hierarchy rather than being an inverted afterthought.

## Dependency policy

Dependencies are limited to the requested stack and the small utilities needed by shadcn-style components: Radix Slot, class variance authority, clsx, tailwind-merge, and Lucide icons. New dependencies require a specific product or maintenance justification.

## Sprint boundary

All music and recommendation data is deterministic mock content. Every integration-like action is labelled as a simulation. No state should be mistaken for working AI, a connector, a database, filesystem access, or export integration.
