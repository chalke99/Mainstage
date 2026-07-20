import type { EventBrief, PerformancePlan } from "@/domain/models/preparation";

export function createMockPerformancePlan(brief: EventBrief, revision = 1): PerformancePlan {
  return {
    id: "demo-performance-plan",
    eventName: brief.eventName,
    thesis: `${brief.role === "support" ? "Support the room rather than dominate it" : "Shape the room with a clear point of view"}: move from warm conversation into an inclusive sunset dancefloor, then leave an emotionally resolved handover.`,
    generatedAt: new Date().toISOString(),
    revision,
    sections: [
      {
        id: "arrival", name: "Arrival", purpose: "Welcome the room and establish warmth without demanding attention.", energy: 1, suggestedMinutes: 20,
        tracks: [
          { trackId: "mock-001", reason: "Its patient soulfulness reflects the requested warmth and leaves space for guests to arrive." },
          { trackId: "mock-002", reason: "Open percussion introduces movement without making the social room feel hurried.", transitionNote: "The softer rhythmic detail widens the palette while preserving the opening's calm." },
          { trackId: "mock-004", reason: "A firmer pulse begins the journey while deliberately avoiding an early familiar anthem." },
        ], alternatives: ["mock-005", "mock-007", "mock-009"],
      },
      {
        id: "build", name: "Build", purpose: "Create trust and introduce a clear dance-led direction.", energy: 2, suggestedMinutes: 20,
        tracks: [
          { trackId: "mock-006", reason: "Warm live percussion gives the mixed audience a natural route from listening to moving." },
          { trackId: "mock-010", reason: "The human vocal lift adds familiarity at the moment the room needs a shared signal.", transitionNote: "The vocal arrival feels earned after two percussion-led choices." },
          { trackId: "mock-015", reason: "A controlled disco-house lift establishes the direction without spending the sunset peak." },
        ], alternatives: ["mock-011", "mock-012", "mock-014"],
      },
      {
        id: "momentum", name: "Momentum", purpose: "Turn confidence into sustained movement and broaden the musical colour.", energy: 3, suggestedMinutes: 25,
        tracks: [
          { trackId: "mock-017", reason: "Playful funk supports the inclusive brief and gives the midpoint an unmistakable pulse." },
          { trackId: "mock-018", reason: "This bridge marks a new chapter while keeping the energy rise controlled.", transitionNote: "Its cleaner drums connect funk looseness to the more precise disco section." },
          { trackId: "mock-020", reason: "Sunlit melody makes the terrace setting part of the musical story rather than decoration." },
        ], alternatives: ["mock-016", "mock-021", "mock-023"],
      },
      {
        id: "peak", name: "Peak", purpose: "Concentrate the trust earned so far into one communal sunset high point.", energy: 5, suggestedMinutes: 20,
        tracks: [
          { trackId: "mock-026", reason: "The communal vocal and stronger drums lift the whole room after the longer build." },
          { trackId: "mock-028", reason: "It sustains momentum while holding the biggest familiar chorus in reserve." },
          { trackId: "mock-034", reason: "A warm, widely legible vocal gives the mixed crowd a shared peak without festival aggression.", transitionNote: "This is the earned release; placing it earlier would flatten the journey." },
        ], alternatives: ["mock-029", "mock-030", "mock-031"],
      },
      {
        id: "release", name: "Release", purpose: "Let the peak breathe while preserving a confident dancefloor.", energy: 3, suggestedMinutes: 20,
        tracks: [
          { trackId: "mock-037", reason: "It reduces intensity through harmony rather than stopping the movement." },
          { trackId: "mock-038", reason: "Percussion holds momentum while the more open arrangement creates needed space.", transitionNote: "A textural reset prevents the closing from feeling like a second peak." },
          { trackId: "mock-044", reason: "The gospel warmth turns peak energy into a generous shared release." },
        ], alternatives: ["mock-039", "mock-040", "mock-042"],
      },
      {
        id: "closing", name: "Closing", purpose: "Resolve the afternoon warmly and leave an easy handover.", energy: 2, suggestedMinutes: 15,
        tracks: [
          { trackId: "mock-045", reason: "Its reflective Balearic character signals that the journey is resolving, not collapsing." },
          { trackId: "mock-049", reason: "A lifted, soulful resolution reflects what the terrace session became." },
          { trackId: "mock-050", reason: "The open-ended groove leaves warmth in the room and space for whatever follows.", transitionNote: "A handover closer is more useful here than the largest final statement." },
        ], alternatives: ["mock-046", "mock-047", "mock-048"],
      },
    ],
  };
}
