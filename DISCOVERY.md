# Mainstage real-world discovery

Sprint 2A adds one source-neutral discovery boundary and one provider: Beatport. It is deliberately separate from the library, crates, Performance Strategy tracks, and export.

## Snapshot refresh

Run `pnpm discovery:refresh` before packaging a competition build. The command requests the five approved public Beatport genre pages, selects six featured releases per genre, follows each release page for its release date, normalises the result, validates provenance and required fields, and replaces the versioned snapshot only after the complete dataset passes validation.

Beatport may decline unattended requests. In that case the command exits with “Refresh unavailable” and does not alter the existing snapshot. The packaged application continues to use the last verified snapshot and labels it **Cached**.

Run `pnpm discovery:validate` to validate the committed snapshot without using the network.

## Stored metadata

Each item stores its stable Mainstage ID, artist, title, optional release title, label, genre, release date, artwork URL, source name, source URL, and retrieval timestamp. The snapshot envelope records its schema version, retrieval time, provider identity, and the public category pages used.

Missing optional metadata stays absent. The refresh process never invents a value.

## Adding a source later

A future provider implements `DiscoverySource.fetchRecent(query)` and returns normalised `DiscoveryTrack` records with provenance. Product code consumes only that contract. Provider-specific parsing and identifiers remain behind the source implementation; snapshot playback uses the same contract through `SnapshotDiscoverySource`.
