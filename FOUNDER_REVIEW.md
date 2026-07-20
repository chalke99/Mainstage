# Mainstage founder review

## Launch Mainstage

Open `dist/Mainstage.app` from Finder. No terminal, local server, JavaScript environment, or account is required for the complete deterministic experience. The optional GPT-5.6 review requires `OPENAI_API_KEY` to be configured as described in `README.md`.

The version 0.2 opening scene appears on first launch. For a repeat demonstration, press **⌘⇧D**, choose **Reset opening scene**, and Mainstage will return to it immediately.

This milestone build targets Apple Silicon Macs and is locally signed for direct review on the build machine.

## The experience

Approach Mainstage as a DJ preparing an afternoon terrace performance for a mixed crowd. The demonstration is pre-filled so you can focus on the product judgement rather than setup.

Allow 8–10 minutes for the complete journey.

## Suggested walkthrough

1. **Opening scene** — Read the product promise, then choose **Begin**. Notice whether this feels like deliberately entering preparation mode rather than dismissing a loading screen.
2. **Welcome** — Select Rekordbox and continue. Notice whether the product purpose and safety boundary are clear before you act.
3. **Music Library** — Choose **Scan music library**. Review whether the summary communicates enough trust and readiness without turning into library administration.
4. **Prepare Event** — Describe the gig in your own words, then choose **Understand this performance**. Review whether the structured brief feels musically literate and trustworthy before creating the performance strategy.
5. **Performance Strategy** — Begin with the overall journey: Arrival, Build, Momentum, Peak, Release, and Closing. Then inspect several individual track explanations and sequence notes. At Discovery Radar, compare **Mainstage analysis** with the optional **AI review**.
6. **Make it yours** — Try moving a track, removing one, replacing one with a mock alternative, changing a phase's energy, and applying a direction such as “more familiar” or “less intense.”
7. **Change the intent** — Return to the brief, edit it, and regenerate. The revision indicator confirms a new demonstration plan.
8. **Export** — Review the playlist name, track count, availability, and destination. Choose **Export playlist** and read the final confirmation carefully.
9. **Appearance** — Switch between dark and light themes at any point using the control in the top-right corner.

For the recoverable error experience, use **Preview import error state** before importing the library normally.

## What to pay attention to

- Can you explain what Mainstage does within the first 30 seconds?
- Does the experience feel like preparing a performance rather than generating a playlist?
- Is the boundary between Mainstage and Rekordbox consistently trustworthy?
- Do the six phases create a convincing musical narrative?
- Are recommendation reasons concise, specific, and useful for making a decision?
- Do adjustments feel collaborative and safely scoped?
- Does the interface feel calm and music-focused without hiding important information?
- Does the final export step feel like a confident handoff back to an existing workflow?
- Is it immediately clear that Mainstage's rule-engine verdict is reproducible and GPT-5.6 is a second opinion that cannot take control?

## Known limitations

- The sample library and Discovery Radar use verified Beatport music metadata; library ownership, history, recommendations, and availability remain demonstration states.
- Plan generation and discovery ranking remain deterministic. GPT-5.6 only reviews their evidence when explicitly requested.
- AI review is unavailable unless `OPENAI_API_KEY` is configured for the app session; the deterministic result remains fully usable.
- Most brief edits do not yet alter the chosen tracks.
- Phase energy and written directions are reflected in the experience but do not rescore the catalogue.
- Album artwork is generated placeholder art.
- Import and export are simulations; Mainstage never reads or writes Rekordbox files in this build.
- Audio playback is intentionally unavailable.

## Feedback that is especially valuable

- Any moment where the next action is unclear.
- Language that feels technical, generic, or unlike an experienced DJ collaborator.
- Explanations that do not earn trust or help you decide.
- Phases or transitions that feel artificial, overly prescriptive, or playlist-like.
- Places where the mock nature of the experience is either distracting or insufficiently clear.
- Information that feels missing, premature, or unnecessarily prominent.
- Whether you would want to continue using Mainstage after this demonstration—and the main reason why or why not.
