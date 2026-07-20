# Mainstage

> Every great set starts before the booth.

I built Mainstage because preparing for a DJ set is fragmented. Your library lives in one place, discovery in another, notes somewhere else, and the reasoning behind your choices mostly stays in your head. Mainstage brings those pieces together, helping you prepare with evidence-based recommendations while keeping the DJ in control.

Mainstage is not DJ software, an autoplay engine, or a replacement for taste. Rekordbox remains the library; Mainstage helps the DJ prepare.

It does five things deliberately well:

- understands the performance you are trying to create;
- analyses the strengths and gaps in your library;
- surfaces a small number of relevant discoveries;
- explains why each recommendation deserves attention; and
- asks GPT-5.6 to review the deterministic analysis rather than replace it.

[Watch the 30-second demonstration](demo/Mainstage-Build-Week-Demo.mp4)

![Mainstage first-run opening scene](demo/frames/01-opening.jpg)

## Product journey

1. Describe the room, crowd, musical direction, energy journey, and constraints in natural DJ language.
2. Review and edit the structured Performance Brief.
3. Shape a six-phase Performance Strategy across Arrival, Build, Momentum, Peak, Release, and Closing.
4. Inspect why each track was selected and how it supports the journey.
5. Review a deliberately small Discovery Radar drawn from a versioned Beatport snapshot.
6. Compare reproducible Mainstage judgement with an optional GPT-5.6 second opinion.
7. Keep the final decision with the DJ.

![Natural-language Performance Brief](demo/frames/04-brief.jpg)

![Mainstage Performance Strategy](demo/frames/06-strategy.jpg)

## Features

- Conversation-first Performance Brief with an editable structured interpretation.
- Calm, phase-based Performance Strategy built around musical intent rather than a flat playlist.
- Explainable recommendations with track roles, transition notes, BPM, key, provenance, and availability.
- Deterministic musical judgement that audits the library and ranks every discovery candidate reproducibly.
- DiscoverySource boundary with Beatport as the first source and a cached, dated snapshot for reliable demonstrations.
- Optional GPT-5.6 review that can agree with or challenge rule-engine assumptions without changing the ranking.
- Developer Panel (`⌘⇧D`) exposing the parsed brief, evidence packet, reasoning steps, score breakdowns, limitations, and verdict comparison.
- First-run opening scene persisted by product version, with a competition-demo reset in the Developer Panel.
- Dark and light themes and a responsive desktop-first interface.
- Deterministic fallback whenever the AI service is unavailable.

![Discovery Radar and explainable judgement](demo/frames/07-discovery.jpg)

![Developer Panel evidence and scoring](demo/frames/09-comparison.jpg)

## Architecture

Mainstage is a Tauri v2 desktop application with a React and TypeScript interface.

```text
Performance Brief
       │
       ├── Deterministic Performance Strategy
       │
       ├── Library audit + DiscoverySource snapshot
       │              │
       │              └── Reproducible ranking and explanations
       │
       └── Versioned evidence packet
                      │
                      └── Optional GPT-5.6 review
                                  │
                                  └── DJ decides
```

The principal boundaries are:

- `src/domain` — source-neutral music, preparation, discovery, and judgement contracts.
- `src/judgement` — deterministic scoring and explainable rule-engine decisions.
- `src/discovery` — provider-neutral discovery interface and versioned snapshots.
- `src/ai` — compact evidence-packet construction and the narrow AI-review contract.
- `src/features` and `src/components` — product screens and reusable interface primitives.
- `src/stores` — Zustand application, preparation, and developer-inspection state.
- `src-tauri` — native desktop shell and secure server-side OpenAI request boundary.

The React application never receives or bundles the OpenAI credential. GPT-5.6 cannot mutate the strategy, reorder releases, or add music. See [Architecture](ARCHITECTURE.md), [Discovery](DISCOVERY.md), and [Deterministic Judgement](JUDGEMENT.md) for the detailed decisions.

## How Codex was used

Project Mainstage was designed and built collaboratively with Codex during OpenAI Build Week 2026. Codex was used to:

- turn product principles into the Product Design Revision 2 and AI Behaviour Specification;
- establish the Tauri, React, TypeScript, routing, state, and design-token foundations;
- implement and verify the first-run journey, Performance Brief, Performance Strategy, and review workflow;
- research and preserve real discovery provenance behind a provider-neutral boundary;
- build the deterministic judgement engine before introducing model judgement;
- expose the complete reasoning trace through the Developer Panel;
- package, sign, launch-test, and iterate on the native Apple Silicon application; and
- capture the real application screens and assemble the Build Week walkthrough.

The commit history intentionally preserves that progression from product foundations to deterministic judgement and finally to a narrowly scoped AI review.

## How GPT-5.6 is used

GPT-5.6 performs one bounded job: review Mainstage's deterministic judgement, challenge weak assumptions, and return a concise DJ-facing second opinion.

It receives a compact, versioned evidence packet containing:

- the Performance Brief;
- the library audit and identified gap;
- the top-ranked releases;
- complete score breakdowns;
- the deterministic verdict; and
- known limitations.

Its structured response separates the AI verdict, agreements, disagreements, evidence used, and assumptions challenged. The deterministic result remains visible and usable if GPT-5.6 is unavailable. No model is used to automate crates, control playback, or make the DJ's decision.

## Installation

### Prerequisites

- Apple Silicon Mac for the current native build target
- Node.js 20 or newer
- pnpm 10 or newer
- Rust installed with rustup
- Xcode Command Line Tools
- Tauri v2 macOS prerequisites

### Run locally

```sh
pnpm install
pnpm tauri dev
```

The deterministic product experience requires no environment variables.

To enable the optional GPT-5.6 review:

```sh
export OPENAI_API_KEY="your-key"
pnpm tauri dev
```

Never commit a key or `.env` file. `OPENAI_API_KEY` is read only by the native process.

### Build the native application

```sh
pnpm package:macos
```

The review bundle is created locally at `dist/Mainstage.app`. Build products, dependency directories, local toolchains, environment files, and credentials are excluded from Git.

Additional checks:

```sh
pnpm build
pnpm discovery:validate
```

## Demo

- [Build Week demonstration video](demo/Mainstage-Build-Week-Demo.mp4)
- [Founder review walkthrough](FOUNDER_REVIEW.md)
- To restore the version 0.2 opening scene, press `⌘⇧D` and choose **Reset opening scene**.

The screenshots and video in this repository were captured from the working Mainstage application. They are not concept renders.

## OpenAI Build Week 2026

Mainstage's competition story is deliberately architectural:

1. Codex helped design and build the product.
2. Deterministic rules make its initial musical judgement inspectable and reproducible.
3. GPT-5.6 reviews that judgement and is allowed to disagree with it.
4. The interface shows both opinions and their evidence.
5. The DJ remains in control.

The interesting part is not that a model can recommend music. It is that Mainstage makes a reproducible judgement first, gives GPT-5.6 room to challenge it, shows the DJ both views, and never hides who makes the final decision.

## Current scope

This is a Build Week demonstration, not a production release. Library import, Rekordbox export, and ownership/history states are currently simulated. Discovery uses a dated Beatport metadata snapshot. The application does not stream audio, purchase music, or modify a DJ library.

The governing product documents are [Product Design Revision 2](PRODUCT_DESIGN_REVISION_2.md) and the [Mainstage AI Behaviour Specification v1](MAINSTAGE_AI_BEHAVIOUR_SPECIFICATION_V1.md).
