# Project Mainstage — Product Design Revision 2

**Status:** Design proposal for review  
**Scope:** Build Week MVP with connector-ready foundations  
**Implementation:** Not started  
**Supersedes:** Revision 1 where the documents conflict

## 1. Product vision

### Positioning

> **Mainstage is an AI-powered preparation environment for DJs.**

Mainstage sits alongside the tools a DJ already uses. It understands the performance they are trying to create, finds appropriate music across connected sources, explains its reasoning, and lets the DJ shape the result before exporting it back into their existing ecosystem.

Mainstage is not DJ software, a streaming application, a library administrator, or an autonomous playlist generator.

### Guiding principle

> **Mainstage doesn't organise files. It understands musical intent.**

The location of music—Rekordbox, Serato, Traktor, Spotify, TIDAL, or Apple Music—is a source detail. The product value is interpreting what the DJ wants to achieve and helping prepare for it.

### Standard of respect

> **Design every interaction as if the user has spent ten years behind a pair of decks.**
>
> Mainstage should respect that experience, speak their language, and help them think more clearly, never talk down to them or oversimplify their craft.

Mainstage is for DJs who care enough about their craft to prepare. Product language should assume musical literacy, use authentic DJ terminology without apology, and simplify software friction rather than simplifying DJing.

### Product promise

```text
Connect Music → Describe the Event → AI Prepares Recommendations
             → Review → Adjust → Export
```

The AI assists. The DJ decides.

### Job to be done

When a DJ has a performance to prepare, help them discover and shape an appropriate selection from music they can actually access, so they reach the event faster, more confident, and with more creative options.

### Non-negotiable principles

1. **Preparation is the product.** Every feature must improve the path from intent to an exportable preparation.
2. **Explain before asking for trust.** Every recommendation includes a concise reason grounded in the brief, source metadata, history, or musical context.
3. **The DJ has final cut.** Suggestions remain removable, reorderable, lockable, and regenerable in explicit sections.
4. **Sources stay visible.** The DJ always knows where a track came from and whether it can be exported to the chosen destination.
5. **Capabilities are honest.** Mainstage never implies that all music services support the same operations.
6. **No hidden automation.** Connecting, regenerating, and exporting are explicit actions with visible consequences.
7. **Calm over complete.** Connector complexity belongs behind a welcoming workflow, not in the first-run experience.

### Relationship with CrateGoblin

```mermaid
flowchart LR
    A["Experiment"] --> B["CrateGoblin"] --> C["Validate"] --> D["Refine"] --> E["Mainstage"]
```

CrateGoblin is the experimental environment. Mainstage is the commercial product. Mainstage may inherit validated principles, never implementation complexity by default. Each feature must justify itself to a first-time user.

## 2. Scope

### Build Week MVP

- Onboard through one **Rekordbox library connector**.
- Import a user-selected Rekordbox XML export safely and read-only.
- Accept and visibly interpret a natural-language event brief.
- Recommend only tracks in the connected collection.
- Explain every recommendation.
- Let the DJ remove, reorder, lock, and regenerate a section.
- Export a validated Rekordbox-compatible XML playlist.

### Designed now, implemented later

- Serato and Traktor library connectors.
- Spotify, TIDAL, and Apple Music streaming connectors, subject to official API capabilities and commercial terms.
- Multiple simultaneous sources.
- Capability-aware export destinations.
- Connector change watching and automatic synchronization.

These are architectural extension points, not Build Week features or promises.

### Explicitly out of scope

DJ playback, mixing, streaming browsing, file management, downloads, audio or DNA editing, library administration, review queues, mashups, cross-service deduplication UI, internal tooling, and direct writes to vendor databases.

## 3. Core journey

| Step | User thought | Product response | Trust signal |
|---|---|---|---|
| Connect Music | “Use the music I already rely on.” | Ask which DJ ecosystem powers their performances, then run connector-specific onboarding. | Exact access and export capabilities are stated before connection. |
| Describe the Event | “Here is what I am trying to achieve.” | Accept natural language and reflect occasion, role, audience, mood, energy arc, and constraints. | The interpretation is visible and correctable. |
| AI Prepares | “Give me a credible starting point.” | Retrieve and sequence source-grounded candidates into named sections. | Every track has an origin, availability, and evidence-bound reason. |
| Review | “Let me understand the choices.” | Present a calm musical arc rather than a metadata table. | Weak assumptions and unavailable transitions are labelled. |
| Adjust | “Make it mine.” | Remove, reorder, lock, and preview regeneration of one section. | Locked tracks and unrelated sections remain untouched. |
| Export | “Return this to my workflow.” | Show destination compatibility, validate, then export explicitly. | The source remains unchanged; unsupported actions are never offered. |

### Returning user

Mainstage opens at **Describe the Event** with quiet context: connected source, last successful sync, track count, and destination capability. Additional sources live under Settings after the first successful preparation; they do not complicate onboarding.

## 4. Onboarding

### First screen

```text
┌──────────────────────────────────────────────────────────────────┐
│ MAINSTAGE                                                        │
│                                                                  │
│                    Welcome to Mainstage                          │
│          Which DJ software powers your performances?             │
│                                                                  │
│                  ○ Rekordbox                                     │
│                  ○ Serato DJ Pro                 Coming later    │
│                  ○ Traktor Pro                   Coming later    │
│                                                                  │
│                                            [ Continue → ]         │
└──────────────────────────────────────────────────────────────────┘
```

Only Rekordbox is selectable during Build Week. Showing the other ecosystems communicates the platform direction without presenting false functionality. If that feels like roadmap theatre during testing, omit disabled options and say “More DJ ecosystems are planned” beneath Rekordbox.

### Rekordbox-specific onboarding

1. Explain in one sentence that Mainstage reads a Rekordbox XML export and never modifies Rekordbox.
2. Show a short, version-appropriate guide for producing the XML file.
3. Let the user choose the file.
4. Validate and normalize locally, then show: track count, playlists, history availability, and any unsupported fields.
5. Continue directly to **Describe the Event**.

Technical language such as XML, adapters, embeddings, and synchronization should appear only where necessary to complete the connection.

## 5. Information architecture

```mermaid
flowchart TD
    A["Mainstage"] --> B["Onboarding"]
    A --> C["Preparation"]
    A --> D["Settings"]
    B --> B1["Choose DJ ecosystem"]
    B --> B2["Connector-specific setup"]
    C --> C1["Connect Music"]
    C --> C2["Describe the Event"]
    C --> C3["Review and Adjust"]
    C --> C4["Export"]
    D --> D1["Connected sources"]
    D --> D2["Privacy and data"]
```

Settings is intentionally secondary and appears after onboarding. Preparations—not libraries, files, or playlists—are the user's primary objects.

### User-facing objects

| Object | Meaning |
|---|---|
| Music source | A connected ecosystem and the capabilities it currently grants |
| Collection | A source-neutral snapshot of accessible tracks, playlists, and evidence |
| Preparation | One event brief, interpretation, musical arc, and working selection |
| Recommendation | A source track, its intended role, reason, evidence, and availability |
| Export | An immutable snapshot sent or downloaded to a supported destination |

Connector IDs, normalization jobs, embeddings, provider payloads, and capability negotiation remain internal.

## 6. Connector model

### Architectural rule

The recommendation engine depends on the unified music model and connector contracts. It never imports Rekordbox-, Serato-, Traktor-, Spotify-, TIDAL-, or Apple-specific types.

```mermaid
flowchart TB
    subgraph Sources["Music ecosystems"]
      R["Rekordbox"]
      S["Serato"]
      T["Traktor"]
      SP["Spotify"]
      TD["TIDAL"]
      AM["Apple Music"]
    end
    subgraph Connectors["Music connector layer"]
      LC["Library connector contract"]
      SC["Streaming connector contract"]
      CAP["Capability manifest"]
    end
    U["Unified music model"]
    REC["Intent and recommendation engine"]
    PREP["Preparation domain"]
    EXP["Capability-aware export layer"]

    R --> LC
    S --> LC
    T --> LC
    SP --> SC
    TD --> SC
    AM --> SC
    LC --> CAP
    SC --> CAP
    LC --> U
    SC --> U
    U --> REC
    REC --> PREP
    PREP --> EXP
    CAP --> EXP
```

### Connector categories

**Library connectors** represent DJ ecosystems and may expose tracks, playlists/crates, history, cue points, ratings, comments, local file metadata, and vendor-specific export formats.

**Streaming connectors** represent officially supported service APIs and expose only the operations the provider, user authorization, subscription tier, region, and current API permit. They do not turn Mainstage into a streaming client.

### Capability manifest

Each connected instance advertises capabilities at runtime rather than inheriting them from a provider label.

```ts
type ConnectorCapability =
  | "library.import"
  | "tracks.read"
  | "playlists.read"
  | "history.read"
  | "catalog.search"
  | "playlists.create"
  | "playlists.update"
  | "playlist.export"
  | "changes.watch";

type CapabilityState = {
  capability: ConnectorCapability;
  available: boolean;
  reason?: "provider_unsupported" | "permission_missing" | "plan_required" | "offline";
};
```

This is an illustrative design contract, not implementation.

The UI renders an action only when the selected connector instance reports it as available. A connector can therefore read playlists but not create them, or export a file without supporting direct playlist updates.

### Connector responsibilities

- Authenticate or guide file selection using provider-appropriate methods.
- Validate untrusted source input.
- Map source data into the unified music model.
- Preserve opaque source identifiers needed for later export.
- Publish capabilities and reasons for unavailable capabilities.
- Translate a source-neutral export manifest into a provider-supported action.
- Return normalized errors and sync progress.

Connectors do not interpret event briefs, rank tracks, sequence a set, or write directly into preparation state.

### Unified music model

The unified model captures shared meaning without pretending all providers are identical.

```text
Track
  identity: canonical fingerprint? + source references[]
  title, artists[], album, duration
  bpm?, musicalKey?, genres[], rating?, comments?
  availability[]: source, status, territory?, subscriptionRequirement?
  evidence: playlist memberships, history events, cues?, source metadata

Playlist / Crate
  name, ordered source track references, source, writable capability

History Event
  track reference, playedAt?, context?, source

Cue Point
  track reference, position, label?, type?, source

Collection Snapshot
  connector instance, importedAt, normalized entities, capability snapshot
```

Fields are optional where providers cannot supply them. Source payloads may be retained behind the connector boundary for lossless export but must not leak into recommendation code.

### Identity and availability

Cross-source identity is probabilistic and must not be collapsed into a single vendor-independent track ID prematurely. The MVP uses one Rekordbox source, so source identity is authoritative. Later multi-source matching should preserve multiple source references and expose uncertainty instead of silently merging tracks.

A recommendation is eligible only when it has a known availability path. Its source badge answers both “where did this come from?” and “where can I use it?” Export validates every selected item against the chosen destination before creating anything.

## 7. Data flow

```mermaid
sequenceDiagram
    actor DJ
    participant UI as Mainstage
    participant Conn as Source connector
    participant Store as Local store
    participant Rec as Recommendation engine
    participant AI as OpenAI
    participant Exp as Export layer

    DJ->>UI: Choose music ecosystem
    UI->>Conn: Connect using provider-specific flow
    Conn->>Conn: Validate and normalize input
    Conn->>Store: Unified collection + capabilities + source references
    UI-->>DJ: Connection summary and limitations

    DJ->>UI: Describe the event
    UI->>AI: Brief to structured intent schema
    AI-->>UI: Intent, constraints, energy arc
    UI-->>DJ: Inspectable interpretation

    UI->>Rec: Intent + selected collection IDs
    Rec->>Store: Filter and retrieve eligible tracks
    Rec->>AI: Intent + bounded source-neutral candidates
    AI-->>Rec: Section placement and evidence-bound explanations
    Rec->>Rec: Validate IDs, availability, locks, evidence
    Rec-->>UI: Proposed preparation

    DJ->>UI: Reorder, remove, lock, regenerate section
    UI->>Rec: Explicit edit or scoped regeneration command
    Rec-->>UI: Previewed revision

    DJ->>UI: Choose destination and confirm export
    UI->>Exp: Immutable source-neutral export manifest
    Exp->>Conn: Translate using destination capability
    Conn-->>DJ: File download or provider-supported result
```

### Trust boundaries

- Connector input is untrusted and vendor-specific; it is size-limited, validated, and normalized before entering the application.
- The model sees a structured brief and bounded, source-neutral metadata—not raw provider exports, credentials, or unrelated collection contents.
- Model output must resolve to supplied candidate IDs. Invented tracks and unsupported evidence are rejected.
- User edits are deterministic domain commands. Lock preservation and section scope are enforced in code.
- Export is permitted only by a live capability check and explicit confirmation.
- OAuth tokens, if future connectors require them, remain encrypted and connector-scoped.

## 8. AI interaction model

```mermaid
flowchart LR
    A["Event brief"] --> B["Structured musical intent"]
    C["Unified collection"] --> D["Capability and availability filter"]
    B --> D
    D --> E["Hybrid retrieval"]
    B --> E
    E --> F["Section-aware ranking"]
    F --> G["Model-assisted sequencing and explanation"]
    G --> H["Schema, identity, evidence validation"]
    H --> I["Editable preparation"]
    J["DJ edits and locks"] --> I
    I -->|"Regenerate one section"| F
```

The model understands intent; connectors understand sources; deterministic application code enforces truth and user control.

Every recommendation stores a one-sentence explanation, machine-readable reason codes, supporting brief/library evidence, source references, availability, and optional adjacent-track relationship. Internal confidence is used to detect weak results, never shown as a pseudo-scientific percentage.

## 9. Local-first architecture decision

### Options compared

| Criterion | Option A — SQLite + local search/vector storage | Option B — PostgreSQL + pgvector |
|---|---|---|
| Build Week | Minimal infrastructure; deterministic demo; fastest thin slice once desktop shell exists | Familiar web stack but requires hosted database, identity, uploads, and network reliability |
| Offline use | Library, preparation, edits, and deterministic search work offline; AI generation needs network unless a local model is added | Core product depends on service availability unless a complex offline cache is built |
| Installation | Requires packaging/signing a desktop app; no account or server setup for basic use | Zero local install in browser, but local DJ library access becomes file upload or a later helper |
| Performance | Excellent for a single DJ's collection; local file access and indexed metadata avoid upload latency | Excellent concurrent/query performance; incurs upload and network overhead for local collections |
| Long-term scale | Scales per device/user; sync, multi-device access, support diagnostics, and migrations require care | Strong central concurrency, analytics, collaboration, operational visibility, and horizontal service growth |
| Commercial viability | Strong privacy and trust story; lower infrastructure cost; desktop updates and support become core competencies | Easier subscription control and cross-device experiences; higher infrastructure, privacy, and breach surface |
| Connector fit | Natural fit for desktop DJ ecosystems and future change watching | Natural fit for cloud streaming APIs; awkward for local ecosystems without upload/helper |
| Failure mode | Device loss or corrupt local DB unless backup/export exists; AI unavailable when offline | Network/service outage can block the whole product; central incident affects many users |

### Decision: Option A for the Build Week MVP

Use a **local-first desktop application with SQLite**. Do not add vector storage until evaluation proves metadata search is inadequate. Start with indexed metadata, playlist membership, history, BPM/key/genre filters, and deterministic scoring; optionally call embeddings through a replaceable retrieval interface later.

This decision best supports the current product truth: the first connector reads a local DJ ecosystem, trust depends on not uploading an entire library unnecessarily, and the demo should survive unreliable venue Wi-Fi except for the explicit AI call.

### What local-first means—and does not mean

- The canonical library snapshot and preparation state live on the DJ's device.
- Import, browsing, reviewing, editing, and export continue without a network connection.
- AI interpretation and recommendation explanation require connectivity in the MVP and degrade honestly when unavailable.
- Mainstage does not claim fully offline AI.
- A minimal relay service may protect the OpenAI API key, enforce budgets, and return structured model responses. It does not become the source of truth for the music library.

### Revisit triggers for PostgreSQL

Adopt a cloud synchronization service—and PostgreSQL—only when validated needs require cross-device preparations, team collaboration, cloud connector webhooks, account-level history, or recovery/sync across installations. SQLite remains the local projection even if a cloud service is later introduced.

## 10. Technical architecture

### Build Week deployment shape

```mermaid
flowchart TB
    subgraph Desktop["Mainstage desktop application"]
      UI["Preparation UI"]
      Domain["Preparation domain"]
      Registry["Connector registry + capability checks"]
      R["Rekordbox XML connector"]
      Rec["Recommendation orchestrator"]
      Exp["Export orchestrator"]
      DB[("SQLite + indexed metadata")]
      Files["Local import/export files"]
      UI --> Domain
      Domain --> Registry
      Registry --> R
      R --> DB
      Domain --> Rec
      Rec --> DB
      Domain --> Exp
      Exp --> Registry
      R --> Files
    end
    Relay["Minimal authenticated AI relay"]
    Model["OpenAI Responses API"]
    Rec --> Relay --> Model
```

### Recommended stack

- **Desktop shell:** Tauri, chosen for small distribution size and controlled filesystem access.
- **UI:** React + TypeScript with three preparation screens plus onboarding.
- **Local domain layer:** Rust commands behind a typed boundary for file access, XML parsing, SQLite transactions, and export.
- **Storage:** SQLite with FTS/indexes; schema migrations and transactional snapshot replacement.
- **AI:** OpenAI Responses API with structured outputs through a minimal authenticated relay so no vendor key ships in the client.
- **Jobs:** local persisted job table and worker for parsing/enrichment; no distributed queue.
- **Telemetry:** opt-in, privacy-preserving product events and redacted crash reports. Library metadata and briefs are excluded by default.

Electron is a viable fallback if team fluency materially improves delivery speed. The architecture requires a desktop boundary, not Tauri specifically.

### Module boundaries

| Module | Owns | Must not own |
|---|---|---|
| Connector registry | Installed connectors, instances, capability snapshots | Vendor parsing or musical intent |
| Rekordbox connector | XML validation, normalization, source IDs, XML export | Recommendation logic |
| Unified collection | Source-neutral tracks, playlists, history, cues, availability | Provider payload semantics |
| Intent | Original brief and structured interpretation | Source access |
| Recommendation | Retrieval, ranking, sections, explanations | Vendor-specific types |
| Preparation | Ordered state, locks, removals, revisions | Model prompts or connector I/O |
| Export | Immutable manifest, destination validation, result | Silent source mutation |
| AI gateway | Schemas, prompt versions, budgets, retries | Canonical preparation state |

### Connector interface shape

```ts
interface MusicConnector {
  describe(): ConnectorDescriptor;
  connect(input: ConnectionInput): Promise<ConnectorInstance>;
  capabilities(instance: ConnectorInstance): Promise<CapabilityState[]>;
  importCollection?(request: ImportRequest): Promise<CollectionSnapshot>;
  search?(request: SearchRequest): Promise<SourceTrack[]>;
  exportPreparation?(manifest: ExportManifest): Promise<ExportResult>;
  watchChanges?(cursor?: string): AsyncIterable<SourceChange>;
}
```

Methods remain optional and every call is guarded by the runtime capability manifest. The interface is an architectural contract to test with a fake connector; it is not permission to implement future providers during Build Week.

### Local data model

```mermaid
erDiagram
    CONNECTOR_INSTANCE ||--o{ CAPABILITY_SNAPSHOT : advertises
    CONNECTOR_INSTANCE ||--o{ COLLECTION_SNAPSHOT : produces
    COLLECTION_SNAPSHOT ||--o{ TRACK : contains
    COLLECTION_SNAPSHOT ||--o{ SOURCE_PLAYLIST : contains
    SOURCE_PLAYLIST }o--o{ TRACK : includes
    PREPARATION ||--o{ BRIEF_VERSION : interprets
    PREPARATION ||--o{ CRATE_SECTION : contains
    CRATE_SECTION ||--o{ CRATE_ITEM : orders
    TRACK ||--o{ CRATE_ITEM : references
    CRATE_ITEM ||--|| RECOMMENDATION_REASON : explains
    PREPARATION ||--o{ EXPORT_MANIFEST : snapshots
    EXPORT_MANIFEST }o--|| CONNECTOR_INSTANCE : targets
```

### Safety and commercial readiness

- Sandboxed filesystem access and explicit user-selected source paths.
- XML parsing with external entities disabled, size limits, encoding checks, and atomic imports.
- SQLite WAL mode, foreign keys, migrations, integrity checks, and recoverable backups before migration.
- Source credentials stored in OS keychain; never in SQLite or logs.
- AI relay sees only bounded source-neutral candidates and the event brief.
- Model responses are schema-validated; source IDs and explanations are checked before display.
- Export always uses a new file for Rekordbox MVP; no direct database writes.
- Privacy copy distinguishes data remaining on-device from the exact subset sent for AI processing.
- Signed application builds, update verification, dependency scanning, and connector contract tests before commercial distribution.

## 11. UI architecture

### Primary flow

- `/onboarding` — choose DJ ecosystem and complete connector-specific setup.
- `/prepare` — describe the event and inspect Mainstage's interpretation.
- `/preparations/:id/review` — review and adjust the musical arc.
- `/preparations/:id/export` — choose an available destination, confirm, and export.
- `/settings/sources` — connect, replace, disconnect, or inspect capabilities after onboarding.

Routes describe conceptual screens; a desktop router need not expose URLs.

### Source presentation

Every recommendation displays a compact origin label such as **Rekordbox Library**. With future multiple sources, origin and availability appear together. The UI never shows a destination action that the connector cannot perform.

Provider settings, authentication, sync errors, and capability limitations are contained in onboarding/Settings. They do not invade the preparation workspace.

## 12. Export workflow

1. The DJ chooses **Export** from a saved preparation revision.
2. Mainstage asks for a destination only when more than one compatible destination exists.
3. The export layer requests a fresh capability snapshot from the destination connector.
4. It validates every selected track has a usable source reference for that destination.
5. Mainstage shows unresolved tracks, the exact action, and whether it creates a file, creates a playlist, or updates one.
6. Explicit confirmation creates an immutable, source-neutral export manifest.
7. The destination connector translates and executes the manifest.
8. The result is validated and recorded locally without changing the preparation revision.

For Build Week, Rekordbox supports only **Export Playlist File**. The connector creates a minimal Rekordbox-compatible XML document, parses it again, verifies identity/order/count/encoding, and offers a download/save location. Rekordbox itself is never modified.

## 13. Evaluation

Quality is measured as preparation usefulness, not playlist plausibility.

- **Groundedness:** every recommendation resolves to an eligible track and real source.
- **Intent adherence:** occasion, role, audience, mood, energy arc, exclusions, and duration.
- **Explanation faithfulness:** every claim is supported by allowed evidence.
- **Availability correctness:** every source badge and export claim matches connector capability.
- **Control preservation:** locks and unrelated sections survive regeneration.
- **Export fidelity:** destination retains selected identity and order.
- **User outcome:** time to useful preparation, retained-track rate, export completion, and DJ-reported confidence.

The evaluation harness uses a fake connector plus sanitized Rekordbox fixtures. This tests platform neutrality without implementing a second real connector.

## 14. Build Week strategy

### What judges should see

One polished end-to-end proof:

1. Choose Rekordbox as the DJ ecosystem.
2. Connect a real, local collection without uploading the full library.
3. Describe a nuanced event in natural language.
4. Watch Mainstage reflect the musical intent and prepare a grounded selection.
5. Inspect two different explanations and visible source labels.
6. Lock, remove, reorder, and regenerate only one section.
7. Export a validated Rekordbox playlist file.

The connector architecture is explained in one diagram or sentence after the product magic, not demonstrated through unfinished provider integrations.

### Roadmap

#### Phase 0 — Design approval and risk spikes

- Approve Revision 2 positioning, onboarding, connector contract, and local-first decision.
- Validate Tauri filesystem/packaging on target demo hardware.
- Import and round-trip several sanitized Rekordbox XML fixtures.
- Compare indexed metadata retrieval against a small embedding experiment.
- Validate structured intent and explanation schemas against representative briefs.

**Gate:** no implementation until the decisions in section 16 are approved.

#### Phase 1 — Walking skeleton

- Desktop shell, local database migrations, typed command boundary, connector registry, and fake connector.
- Four-screen flow: onboarding, describe, review, export.
- Immutable preparation revision exported through the fake connector.

#### Phase 2 — Rekordbox connector

- Secure XML import, source-neutral normalization, capability manifest, local indexing, and status UI.
- Minimal validated XML playlist export.

#### Phase 3 — Intent and recommendations

- Structured brief interpretation.
- Deterministic filtering and metadata retrieval behind a replaceable interface.
- Section-aware sequencing and evidence-bound explanations.
- Grounding, availability, budget, and failure validation.

#### Phase 4 — DJ control loop

- Reorder, remove with undo, lock, scoped regeneration preview, preparation revisioning, and accessible alternatives to drag actions.

#### Phase 5 — Judge polish

- Error/offline states, performance, privacy copy, demo instrumentation, signed demo build, and rehearsed fallback fixture.

### Three-minute demo

**0:00–0:20 — Positioning.** “Mainstage is an AI-powered preparation environment for DJs.” Choose Rekordbox and show the read-only local connection.

**0:20–0:45 — Intent.** Type a terrace-session brief. Mainstage reflects the intended occasion, mood, and energy arc.

**0:45–1:30 — Preparation.** Show the proposed arc, source labels, and two evidence-bound reasons. State that the recommendation engine operates on a source-neutral music model.

**1:30–2:15 — Control.** Lock a favourite, remove and reorder tracks, regenerate only “Funky lift,” preview the change, and preserve the locked track.

**2:15–2:50 — Existing workflow.** Export a validated Rekordbox XML playlist without modifying Rekordbox.

**2:50–3:00 — Close.** “Mainstage doesn't organise files. It understands musical intent.”

## 15. Risks and deliberate constraints

| Risk | Design response |
|---|---|
| Connector abstraction becomes speculative | Implement Rekordbox plus a fake contract-test connector only; extract common meaning from real needs. |
| Disabled future providers confuse first-time users | Test either disabled choices or one selectable choice with quiet “more ecosystems planned” copy. |
| Local-first is mistaken for offline AI | Clearly separate offline preparation/edit/export from online AI operations. |
| Streaming APIs cannot support desired exports | Runtime capabilities and honest UI; no provider promise before API/legal validation. |
| Unified model loses vendor detail | Preserve opaque source payload/reference behind the connector boundary. |
| Cross-source duplicates create false identity | Preserve source references and uncertainty; defer automatic merging. |
| Desktop packaging consumes Build Week | Time-box the Tauri spike and retain Electron as a delivery fallback. |
| Metadata-only retrieval feels shallow | Evaluate first; keep a replaceable retrieval interface and add embeddings only if measured quality requires them. |

## 16. Decisions required before implementation

1. Approve **“An AI-powered preparation environment for DJs”** as the canonical positioning.
2. Approve connector-first boundaries while implementing only Rekordbox plus a fake test connector for MVP.
3. Approve local-first desktop architecture with SQLite and a minimal AI relay.
4. Approve indexed metadata retrieval first, with no vector dependency until evaluation justifies it.
5. Choose Tauri or the time-boxed Electron fallback based on the packaging spike.
6. Confirm supported Rekordbox versions and XML dialects.
7. Decide whether onboarding shows disabled future DJ ecosystems or only the currently supported one.
8. Approve the rule that streaming providers are future capability-limited sources, not Build Week integrations.

## 17. Definition of MVP done

- A first-time user understands “preparation environment” within 30 seconds.
- Rekordbox connects through a connector contract and normalizes into source-neutral models.
- The collection remains local except for the bounded metadata explicitly sent for AI work.
- Representative briefs produce only real, available source tracks.
- Every recommendation shows a faithful reason and visible source.
- The DJ can remove, reorder, lock, and regenerate one section without collateral changes.
- Export capability is checked at runtime and a validated playlist imports into a supported Rekordbox version in the chosen order.
- A fake connector passes the same contract tests, demonstrating extensibility without adding a second unfinished integration.
- The full judge journey completes reliably in under three minutes.
