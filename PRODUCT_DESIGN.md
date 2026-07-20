# Project Mainstage — Product and Architecture Design

**Status:** Superseded by [Product Design Revision 2](./PRODUCT_DESIGN_REVISION_2.md)  
**Scope:** Build Week MVP  
**Implementation:** Not started

## 1. Product vision

### One-sentence product

Project Mainstage turns a DJ's natural-language gig brief and existing Rekordbox library into an explainable, editable playlist that can be exported back to Rekordbox.

### Product promise

> Describe the gig. Review the suggestions. Export to Rekordbox.

### The job to be done

When a DJ has a gig to prepare, help them find and sequence appropriate music from the collection they already trust, so they can arrive confident without spending hours searching and administrating playlists.

### Product position

Mainstage is a preparation assistant, not DJ software and not a library manager. Rekordbox remains the source of truth. Mainstage reads the library, proposes a temporary working crate, explains its reasoning, and exports only when the DJ explicitly asks.

### Experience principles

1. **Explain before asking for trust.** Every suggested track has a short, specific reason tied to the brief, library evidence, or its place in the set.
2. **The DJ has final cut.** Suggestions are always editable. Locked tracks survive regeneration. Nothing is silently changed.
3. **One obvious journey.** The interface has three verbs: describe, review, export.
4. **Crate digging, not data entry.** Artwork, track identity, energy, and musical relationships lead; metadata is supporting detail.
5. **Rekordbox is respected.** Import is read-only. Export is explicit, previewable, and non-destructive.
6. **Confidence over false certainty.** Missing or weak metadata is stated plainly. The product never invents track facts.

### MVP outcome and non-goals

The MVP succeeds when a DJ can connect a Rekordbox export, describe a gig, understand and adjust a proposed crate, and download a Rekordbox-compatible playlist. Library editing, track acquisition, audio editing, review queues, integrations, operational tooling, and autonomous set generation are excluded.

### Build Week story

The demo should prove one magical but credible transformation: a vague human brief becomes a useful crate made entirely from the DJ's own music, with a visible explanation for every choice and an export the DJ already knows how to use.

## 2. Core user journey

### First-run golden path

| Step | User intent | Mainstage response | Trust signal |
|---|---|---|---|
| 1. Connect | “Use my collection.” | User selects a Rekordbox XML export. Mainstage validates and analyses it without changing the source. | “Read-only; your Rekordbox library will not be modified.” |
| 2. Describe | “Tell you what I am playing.” | A single large prompt accepts a plain-language gig brief, with optional example prompts. | The app reflects its interpretation: occasion, role, audience, mood, energy arc, and constraints. |
| 3. Generate | “Give me a strong starting point.” | Mainstage retrieves candidates from the user's library and proposes a sequenced crate. | Every track includes a concise reason; uncertain assumptions are labelled. |
| 4. Review | “Make this mine.” | User previews reasoning, removes and reorders tracks, locks favourites, and regenerates a selected section. | Locked tracks do not move; regeneration previews the affected range. |
| 5. Export | “Put it back into my workflow.” | User names the playlist, reviews a summary, and downloads a Rekordbox-compatible XML playlist. | Explicit confirmation; source library remains untouched. |

### Returning-user path

The app opens on the brief screen with the last successful library scan shown as quiet context: track count, playlist count, and scan date. The DJ can start immediately or replace the library snapshot.

### Important recovery paths

- **Invalid or unsupported XML:** explain what was expected and show how to export XML from Rekordbox.
- **Sparse metadata:** continue with available evidence; distinguish metadata-based conclusions from AI interpretation.
- **Too few matches:** preserve the brief, explain which constraint is limiting results, and offer a narrower compromise for approval.
- **Generation failure:** keep the brief and any approved crate state; retry never discards user work.
- **Export failure:** keep the crate intact and offer a retry; never imply that Rekordbox was changed.

## 3. Screen wireframes

The shell is deliberately quiet: brand and library status in the header, a three-step progress indicator, and one primary task per screen. “Projects,” dashboards, analytics, and persistent database-style navigation are intentionally absent.

### Screen 1 — Describe the gig

```text
┌──────────────────────────────────────────────────────────────────────┐
│ MAINSTAGE                          Library: 8,421 tracks · Ready      │
│                                                                      │
│     1 Describe              2 Review              3 Export           │
│                                                                      │
│              What are you preparing for?                            │
│       ┌──────────────────────────────────────────────────────┐       │
│       │ Funky afternoon terrace session. Start warm and     │       │
│       │ build toward upbeat disco by sunset.                │       │
│       └──────────────────────────────────────────────────────┘       │
│                                                                      │
│       Try: Wedding · Opening set · Corporate party                   │
│                                      [ Build my crate → ]            │
└──────────────────────────────────────────────────────────────────────┘
```

After submission, a compact interpretation appears before generation: “Terrace · warm opening · funky/soulful · rising energy · disco finish.” The DJ can correct it in plain language. This makes the model's understanding inspectable without turning the brief into a form.

### Screen 2 — Review the crate

```text
┌──────────────────────────────────────────────────────────────────────┐
│ MAINSTAGE      Terrace at sunset                         24 tracks   │
│                                                                      │
│  Your arc:  Warm arrival ───── Funky lift ───── Disco sunset         │
│                                                                      │
│  WARM ARRIVAL                                      [ Regenerate ]   │
│  ≡  01  Artist — Track           103 BPM  8A   ☆ Lock              │
│         “A relaxed groove that opens without spending the energy.”   │
│  ≡  02  Artist — Track           106 BPM  9A   ★ Locked            │
│         “Fits the soulful brief and bridges naturally from track 1.” │
│                                                                      │
│  FUNKY LIFT                                        [ Regenerate ]   │
│  ≡  09  Artist — Track           113 BPM  10A  ☆ Lock              │
│         “A familiar vocal lift at the midpoint of the energy arc.”   │
│                                                                      │
│  [← Edit brief]                               [ Review export → ]    │
└──────────────────────────────────────────────────────────────────────┘
```

Reorder uses drag-and-drop with keyboard actions. Remove is available on row focus/selection. Regeneration operates on a named section, never the whole crate by surprise, and shows the proposed replacement before applying it.

### Screen 3 — Export

```text
┌──────────────────────────────────────────────────────────────────────┐
│ MAINSTAGE                                     1 Describe  2 Review  3│
│                                                                      │
│                         Ready for Rekordbox                          │
│                                                                      │
│       Playlist name   [ Terrace at sunset — 20 Jul 2026       ]      │
│                                                                      │
│       24 tracks · ~1h 52m · 103–124 BPM                              │
│       Locked favourites: 3 · Unresolved tracks: 0                    │
│                                                                      │
│       ✓ Downloads a Rekordbox-compatible XML playlist                │
│       ✓ Does not modify your Rekordbox library                       │
│                                                                      │
│       [← Back to crate]             [ Export playlist ↓ ]            │
└──────────────────────────────────────────────────────────────────────┘
```

Export is a confirmation, not a settings page. Advanced Rekordbox options are omitted from the MVP.

## 4. Information architecture

```mermaid
flowchart TD
    A["Mainstage"] --> B["Library connection"]
    A --> C["Preparation flow"]
    C --> D["1. Describe"]
    C --> E["2. Review"]
    C --> F["3. Export"]
    B --> B1["Select Rekordbox XML"]
    B --> B2["Import status and replace snapshot"]
    D --> D1["Natural-language brief"]
    D --> D2["Brief interpretation"]
    E --> E1["Set arc and sections"]
    E --> E2["Track reasons"]
    E --> E3["Reorder, remove, lock"]
    E --> E4["Regenerate section"]
    F --> F1["Export summary"]
    F --> F2["Rekordbox XML download"]
```

There are only two durable concepts visible to users: the current **library snapshot** and a **preparation**. A preparation contains the brief, its interpretation, and the working crate. “AI jobs,” embeddings, candidate pools, and database records are implementation details and do not enter the navigation.

### Core product objects

| Object | Purpose | Lifecycle |
|---|---|---|
| Library snapshot | Read-only normalized view of the selected Rekordbox XML | Replaced only by explicit import |
| Brief | The DJ's original words | Preserved verbatim for traceability |
| Brief interpretation | Structured, editable understanding used for retrieval | Versioned when the brief changes |
| Preparation | Container for one gig and its state | Draft until exported; may be reopened |
| Crate section | A named phase of the intended energy arc | Generated, then user-adjusted |
| Recommendation | A library track, placement, reason, and evidence | Acceptable, removable, movable, lockable |
| Export | Immutable snapshot of the chosen ordered tracks | Created only on explicit user action |

## 5. Data flow

```mermaid
sequenceDiagram
    actor DJ
    participant UI as Mainstage UI
    participant API as Application API
    participant Import as Rekordbox importer
    participant Store as Local data store
    participant Rec as Recommendation engine
    participant AI as OpenAI model
    participant Export as Export builder

    DJ->>UI: Select Rekordbox XML
    UI->>API: Upload file
    API->>Import: Validate and parse read-only
    Import->>Store: Save normalized snapshot and search features
    API-->>UI: Library summary

    DJ->>UI: Submit natural-language brief
    UI->>API: Create preparation
    API->>AI: Structure brief using fixed schema
    AI-->>API: Intent, constraints, energy arc
    API-->>UI: Show interpretation for inspection

    API->>Rec: Retrieve and rank library candidates
    Rec->>AI: Brief + bounded candidate metadata
    AI-->>Rec: Section placement + concise reasons
    Rec->>Store: Save proposed crate and evidence
    Rec-->>UI: Stream complete sections

    DJ->>UI: Reorder, remove, lock, regenerate section
    UI->>API: Explicit edit command
    API->>Store: Persist user decision
    API->>Rec: Regenerate only selected section, preserving locks
    Rec-->>UI: Preview proposed changes

    DJ->>UI: Confirm export
    UI->>API: Export ordered crate
    API->>Export: Build and validate XML
    Export-->>DJ: Download file
```

### Trust boundaries

- The imported Rekordbox XML is treated as untrusted input: size-limited, schema-validated, parsed with external entities disabled, and never executed.
- Rekordbox is never opened or written to. The only outward action is downloading a new export file.
- The model sees only the brief and metadata required to rank candidate tracks—not the source XML or unrelated library contents.
- Model output is schema-validated and treated as a proposal. Track IDs must resolve to retrieved candidates; invented tracks are rejected.
- User edits are deterministic application commands, not model instructions. Locked-track invariants are enforced in application code.

## 6. AI interaction model

The recommendation system is a small pipeline, not a single “make me a playlist” prompt.

```mermaid
flowchart LR
    A["Natural-language brief"] --> B["Structured interpretation"]
    L["Normalized library snapshot"] --> C["Deterministic filters"]
    B --> C
    C --> D["Hybrid candidate retrieval"]
    D --> E["Section-aware ranking"]
    B --> E
    E --> F["Model-assisted sequencing and explanation"]
    F --> G["Schema and evidence validation"]
    G --> H["Editable proposed crate"]
    U["DJ edits and locks"] --> H
    H -->|"regenerate one section"| E
```

### Why this model

1. **Structure the brief first.** A typed schema for occasion, role, audience, moods, genres, energy arc, duration, and hard constraints gives the UI something the DJ can inspect and gives later stages stable inputs.
2. **Retrieve before calling the model.** Deterministic filters and hybrid retrieval keep suggestions inside the real library, reduce cost, and make hallucinated tracks structurally impossible.
3. **Use rules where rules are stronger.** BPM, key, playlist membership, history, duplicates, exclusions, and lock preservation belong in code. The model handles ambiguous musical language, contextual fit, sequencing trade-offs, and natural explanations.
4. **Bind explanations to evidence.** Each reason is generated from an allowed evidence bundle: brief match, section role, metadata, history/playlists, and adjacent-track relationship. Unsupported claims are removed or softened.
5. **Make regeneration surgical.** A regeneration request includes the selected section, neighbouring boundary tracks, locked tracks, rejected track IDs, and the current interpretation. It returns a preview, not an automatic mutation.

### Explanation contract

Every recommendation stores:

- `summary`: one sentence written for a DJ;
- `reason_codes`: machine-readable evidence categories;
- `evidence`: the exact brief attributes and library signals used;
- `confidence`: internal ranking confidence, used to detect weak results—not shown as a pseudo-scientific percentage;
- `relationship`: optional transition rationale to the preceding or following track.

Good: “Keeps the soulful mood while lifting from 108 to 112 BPM for the middle section.”  
Bad: “AI confidence: 94%” or “This will make the crowd dance.”

### Feedback model

For the MVP, feedback affects the current preparation only. Remove means “do not suggest this track again in this preparation”; lock means “preserve this track and position boundary during regeneration.” Cross-user learning and opaque personalization are intentionally deferred.

## 7. Technical architecture

### Recommended shape: modular monolith plus a background worker

```mermaid
flowchart TB
    subgraph Client["Web client"]
      UI["React / Next.js UI"]
      State["Server-backed preparation state"]
    end
    subgraph App["Application service"]
      HTTP["Typed HTTP API"]
      Domain["Preparation domain"]
      Importer["Rekordbox XML importer"]
      Recommender["Recommendation orchestrator"]
      Exporter["Rekordbox XML exporter"]
      Jobs["Job runner"]
    end
    DB[("PostgreSQL + pgvector")]
    Files[("Private object storage")]
    Model["OpenAI Responses API"]

    UI <--> HTTP
    HTTP --> Domain
    Domain <--> DB
    HTTP --> Jobs
    Jobs --> Importer
    Jobs --> Recommender
    Importer --> DB
    Importer --> Files
    Recommender <--> DB
    Recommender <--> Model
    Domain --> Exporter
    Exporter --> DB
```

### Major decisions and reasoning

#### One deployable application first

A modular monolith is the simplest operational shape for Build Week and early commercial use. Library import, preparation logic, recommendations, and export share transactions and domain rules; separating them into services now would add queues, contracts, deployments, and failure modes without product value. Module boundaries allow later extraction if scale proves it necessary.

#### Web app, not a desktop app, for the MVP

A responsive web app is quickest to demo, distribute, instrument, and update. File upload/download supports the safe XML workflow without local Rekordbox access. A signed desktop helper can be considered later only if users need automatic library synchronization.

#### PostgreSQL with pgvector

One database can hold relational library metadata, preparations, explicit user edits, job state, and embeddings. This avoids a separate vector database while the retrieval corpus is scoped per user. Row-level ownership, composite indexes, and approximate vector indexes provide a credible path to thousands of DJs.

#### Background jobs without premature distributed infrastructure

XML parsing, embedding, and crate generation should run outside request/response time. Start with a database-backed job runner in the same codebase, with idempotent jobs and observable progress. Move to dedicated queue infrastructure only when measured throughput requires it.

#### Private object storage for uploaded and exported files

Raw imports and generated exports are short-lived, encrypted, private objects with retention limits. Normalized track metadata lives in PostgreSQL. This prevents large blobs from burdening transactional storage and makes deletion policies straightforward.

#### Typed boundary schemas

The UI/API contract, model structured outputs, importer results, recommendation objects, and export manifest all use versioned schemas. This is the main defence against unpredictable AI output and changing Rekordbox formats.

### Suggested implementation stack

The exact vendors can change after design review; the architectural constraints matter more than brand choices.

- **UI/application:** Next.js with TypeScript, server-rendered shell, and client interactions for crate editing.
- **API/domain:** TypeScript modules in the same repository and deployable; explicit command handlers for edits.
- **Database:** managed PostgreSQL with pgvector.
- **Jobs:** database-backed worker with idempotency keys and progress events.
- **Files:** S3-compatible private object storage with signed, expiring downloads.
- **AI:** OpenAI Responses API with structured outputs; embedding model for metadata/semantic retrieval.
- **Observability:** structured logs, traces around import/recommend/export, model request IDs, latency/cost metrics, and privacy-safe product events.

This deliberately avoids GraphQL, microservices, a standalone vector database, event sourcing, Kubernetes, and real-time collaboration for the MVP.

### Domain modules

| Module | Owns | Must not own |
|---|---|---|
| Identity | Account and library ownership | Recommendation behaviour |
| Library | XML parsing, normalization, snapshots, search features | Rekordbox writes |
| Briefs | Original text and structured interpretation | Track ranking |
| Recommendations | Retrieval, ranking, sections, reasons, regeneration | Direct UI mutation |
| Preparations | Crate state, ordering, removals, locks, version checks | Model prompts |
| Exports | Immutable manifest, XML building and validation | Library modification |

### Data model, at MVP resolution

```mermaid
erDiagram
    USER ||--o{ LIBRARY_SNAPSHOT : owns
    LIBRARY_SNAPSHOT ||--o{ TRACK : contains
    LIBRARY_SNAPSHOT ||--o{ SOURCE_PLAYLIST : contains
    SOURCE_PLAYLIST }o--o{ TRACK : includes
    USER ||--o{ PREPARATION : creates
    PREPARATION ||--|| BRIEF_VERSION : uses
    PREPARATION ||--o{ CRATE_SECTION : contains
    CRATE_SECTION ||--o{ CRATE_ITEM : orders
    TRACK ||--o{ CRATE_ITEM : references
    CRATE_ITEM ||--|| RECOMMENDATION_REASON : explains
    PREPARATION ||--o{ EXPORT_MANIFEST : snapshots
```

History is normalized as library evidence associated with tracks. The source-specific Rekordbox identifiers are preserved so the exporter can reference the correct tracks without fuzzy matching.

### State and concurrency

- The server owns canonical preparation state; optimistic UI makes reorder/remove/lock feel immediate.
- Every edit includes a preparation version. Conflicts return the current state rather than overwriting edits.
- Generation creates a proposed revision. The client applies it only after confirmation.
- Exports reference an immutable revision, so the downloaded ordering can be audited and reproduced.

### Privacy, safety, and commercial readiness

- Encrypt data in transit and at rest; isolate every query by user ownership.
- Default to deleting raw XML after normalization; publish clear retention and account-deletion behaviour.
- Do not train on customer libraries or briefs by default.
- Sanitize filenames and text, limit upload size, disable XML external entities, and malware-scan uploads where infrastructure permits.
- Redact track titles and user brief text from routine logs; keep model inputs out of analytics.
- Rate-limit costly generation endpoints and enforce per-job budgets.
- Version prompt templates and model choices; keep a deterministic replay fixture for evaluation.

## 8. Export workflow

1. The user chooses **Review export** from a saved crate revision.
2. Mainstage validates that every crate item maps to a source Rekordbox track identifier and flags unresolved items before export.
3. The user supplies a playlist name and sees track count, approximate duration, BPM range, locked-track count, and warnings.
4. On explicit confirmation, the server creates an immutable export manifest containing ordered source track IDs and the originating preparation revision.
5. The exporter builds a minimal Rekordbox-compatible XML document containing a playlist that references those tracks.
6. A second parser validates the generated XML, track count, ordering, identifiers, encoding, and required fields.
7. The user downloads the file and imports it using Rekordbox's normal import workflow.

### Why XML export for MVP

XML is inspectable, testable, and non-destructive. Direct database writes would violate the trust promise and bind Mainstage to undocumented internal storage. Exporting a file makes the moment of change visible and reversible.

### Compatibility strategy

Maintain anonymized, licensed fixtures representing supported Rekordbox XML versions and edge cases. Contract tests parse fixture imports and verify round-trip playlist identity and order. The UI states the supported export format explicitly; compatibility claims are never inferred from a single sample library.

## 9. UI architecture

### Route model

- `/` — library readiness plus the brief composer;
- `/preparations/:id/review` — the crate and its sections;
- `/preparations/:id/export` — confirmation and download;
- a lightweight library replacement dialog, not a separate administration area.

### Component boundaries

```mermaid
flowchart TD
    Shell["App shell"] --> Progress["Describe / Review / Export progress"]
    Shell --> Library["Library status"]
    Shell --> Route["Current step"]
    Route --> Brief["Brief composer + interpretation"]
    Route --> Review["Crate review"]
    Route --> Export["Export confirmation"]
    Review --> Arc["Energy arc"]
    Review --> Section["Crate section"]
    Section --> Track["Track row"]
    Track --> Reason["Recommendation reason"]
    Track --> Actions["Reorder / remove / lock"]
```

Track rows should remain readable and musical: artwork placeholder, title/artist, BPM/key, and one reason. Secondary metadata is progressively disclosed. Tables, filter builders, bulk-edit toolbars, dashboards, and multi-pane inspectors would undermine the intended feel.

### UI state rules

- Loading is expressed in the affected section, not with a full-screen blocker.
- Streaming may reveal complete sections, but incomplete track rows are never shown as final recommendations.
- Locked state and unsaved operations have both icon and text cues.
- Undo is offered immediately after removing a track.
- Regeneration always identifies its scope and never changes another section.
- Keyboard and screen-reader equivalents exist for drag actions.

## 10. Evaluation plan

AI quality should be judged on product outcomes, not whether a playlist merely looks plausible.

### Offline evaluation set

Create a consented, de-identified suite of representative libraries and briefs across weddings, clubs, bars, festivals, and corporate events. Expert DJs assess:

- library-groundedness: every recommendation exists and is correctly identified;
- constraint adherence: role, exclusions, duration, tempo, and requested mood;
- section coherence and energy-arc fit;
- transition plausibility using available metadata;
- explanation faithfulness to the evidence supplied;
- diversity: avoidance of duplicates and monotonous artist/playlist clustering.

### Product metrics

- Time from brief submission to first useful crate.
- Percentage of proposed tracks retained at export.
- Number and scope of regenerations before export.
- Export completion rate.
- Explanation expansion/inspection rate, paired with qualitative interviews.
- Import and export failure rates by Rekordbox format version.

Do not optimize raw generation count or time in app; success means less preparation time with higher confidence.

## 11. Development roadmap

### Phase 0 — Design review and risk spikes (1–2 days)

**Outcome:** agreement on the golden path and proof that the two hardest boundaries are feasible.

- Review this product/architecture proposal with DJs and Build Week stakeholders.
- Validate import/export against several sanitized real Rekordbox XML fixtures.
- Run a small recommendation spike using metadata-only retrieval and structured model output.
- Approve the explanation contract and the three-screen interaction model.
- Define the demo library and three representative briefs.

**Gate:** no product implementation until the journey, export boundary, and AI contract are approved.

### Phase 1 — Walking skeleton (days 2–3)

**Outcome:** one thin end-to-end path with fixture data.

- Establish the modular monolith, typed schemas, database, job runner, and observability baseline.
- Render the three-step shell and persist a preparation.
- Generate and validate a minimal XML playlist from a known ordered fixture.

### Phase 2 — Safe library intelligence (days 3–4)

**Outcome:** a real user can import and search their collection.

- File validation, secure XML parsing, normalization, library summary, and replacement flow.
- Search features and embeddings with idempotent background processing.
- Fixture suite for missing fields, duplicates, encodings, and large libraries.

### Phase 3 — Explainable crate generation (days 4–6)

**Outcome:** a brief becomes a credible, grounded crate.

- Structured brief interpretation and user-visible reflection.
- Deterministic filters, hybrid retrieval, section ranking, sequencing, and evidence-bound reasons.
- Schema validation, budget limits, failure recovery, and evaluation harness.

### Phase 4 — DJ control loop (days 6–7)

**Outcome:** the proposal becomes the DJ's crate.

- Reorder, remove with undo, lock, section regeneration preview, and version conflict handling.
- Keyboard-accessible alternatives and focused usability pass.

### Phase 5 — Export and judge polish (days 7–8)

**Outcome:** a reliable three-minute demo and a trustworthy handoff to Rekordbox.

- Export summary, immutable manifest, XML generation, second-pass validation, and download.
- Performance, empty/error states, privacy copy, visual calm, and demo instrumentation.
- Rehearse the demo against a preflight checklist and a fallback fixture.

### Post-MVP candidates, only after evidence

Automatic library sync, richer audio features, reusable brief templates, collaborative planning, longer-term taste learning, additional DJ platforms, and mobile review are discovery candidates—not commitments.

## 12. Three-minute judge demo

**0:00–0:20 — The problem.** “This is my real Rekordbox library. Preparing the right crate still takes hours.” Show the read-only library summary.

**0:20–0:45 — The promise.** Type: “Funky afternoon terrace session. Start warm and build toward upbeat disco by sunset.” Mainstage reflects the interpretation in one line.

**0:45–1:30 — The magic.** Generate the crate. Show the energy arc and open two reasons: one grounded in the brief, another explaining adjacency. Emphasize that every result is from the DJ's library.

**1:30–2:15 — Control.** Lock a favourite, remove one track, reorder another, then regenerate only “Funky lift.” Preview and accept the change; the locked favourite remains untouched.

**2:15–2:50 — Workflow respect.** Review the export summary and download the Rekordbox-compatible XML. State clearly that Mainstage never modifies Rekordbox.

**2:50–3:00 — Close.** “Describe the gig. Review the suggestions. Export to Rekordbox.”

## 13. Decisions required before implementation

1. Approve file-based Rekordbox XML import/export as the MVP boundary.
2. Approve the three-screen journey and absence of project/dashboard navigation.
3. Confirm whether raw imported XML is deleted immediately after normalization or retained briefly for support and reprocessing.
4. Approve metadata-only recommendations for Build Week, or provide a legally and technically viable source of audio-derived features.
5. Choose the exact Rekordbox versions and XML dialects the MVP will claim to support.
6. Approve the recommendation explanation contract and the policy that regeneration is previewed and section-scoped.

## 14. Definition of MVP done

- A new user understands the product promise within 30 seconds.
- A supported Rekordbox XML library imports without modifying its source.
- Three representative briefs produce only library-grounded recommendations.
- Every recommended track has a concise, evidence-faithful reason.
- The DJ can remove, reorder, lock, and regenerate a section without losing unrelated choices.
- Exported XML preserves the chosen track order and imports successfully into a supported Rekordbox version.
- The complete golden path is demonstrable in under three minutes, including one transparent recovery state.
