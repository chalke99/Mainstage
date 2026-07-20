# Deterministic musical judgement

Sprint 2B introduces a pure, replaceable judgement boundary between the Performance Brief, verified library metadata, and DiscoverySource results. It proves the recommendation contract before an AI service is introduced.

The current engine:

1. parses the existing Performance Brief;
2. audits library size, genre distribution and BPM range;
3. identifies an evidence-based preparation gap;
4. scores every discovery release for intent fit, collection gap, artist novelty, label novelty and freshness;
5. ranks all candidates and exposes only the top three in Discovery Radar; and
6. records the complete reasoning trace for inspection.

The engine uses metadata only. It does not claim to know how a release sounds, and explicitly asks the DJ to audition transition quality. External releases remain outside the library, crates, Performance Strategy and export.

Press **⌘⇧D** on macOS—or **Ctrl⇧D** on other platforms—to open the Developer Panel. It displays the parsed brief, library summary, discovery snapshot, reasoning steps, all recommendation scores and the explanation behind every rank.

The future AI judgement layer must return the same behavioural outputs. Replacing the engine must not require a new user workflow or a redesign of Performance Strategy.
