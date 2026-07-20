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
          { trackId: "mock-004", reason: "At 95 BPM, it leaves the most space in the verified sample crate and gives the room somewhere unhurried to begin." },
          { trackId: "mock-022", reason: "Its 114 BPM indie-dance profile introduces movement without jumping straight to house tempo.", transitionNote: "The tempo step begins the journey while preserving useful headroom." },
          { trackId: "mock-026", reason: "The 120 BPM disco route brings the brief's warmer musical language into focus before the build." },
        ], alternatives: ["mock-002", "mock-032", "mock-038"],
      },
      {
        id: "build", name: "Build", purpose: "Create trust and introduce a clear dance-led direction.", energy: 2, suggestedMinutes: 20,
        tracks: [
          { trackId: "mock-025", reason: "A 124 BPM disco selection establishes the requested direction without immediately chasing peak pace." },
          { trackId: "mock-028", reason: "The Toy Tonics release keeps the disco thread visible while adding a firmer 124 BPM pulse.", transitionNote: "Matching tempo lets the musical colour change without forcing the energy." },
          { trackId: "mock-033", reason: "The extended disco mix offers a clear handover from the warm opening into a dance-led build." },
        ], alternatives: ["mock-037", "mock-002", "mock-005"],
      },
      {
        id: "momentum", name: "Momentum", purpose: "Turn confidence into sustained movement and broaden the musical colour.", energy: 3, suggestedMinutes: 25,
        tracks: [
          { trackId: "mock-003", reason: "A 126 BPM house track gives the midpoint a more focused club pulse after the disco-led build." },
          { trackId: "mock-024", reason: "The Defected release strengthens the soulful brief while moving the strategy to 127 BPM.", transitionNote: "It works as the bridge between disco warmth and a more direct house section." },
          { trackId: "mock-041", reason: "Funky House at 126 BPM reinforces the requested lift without increasing the pace again." },
        ], alternatives: ["mock-006", "mock-014", "mock-029"],
      },
      {
        id: "peak", name: "Peak", purpose: "Concentrate the trust earned so far into one communal sunset high point.", energy: 5, suggestedMinutes: 20,
        tracks: [
          { trackId: "mock-001", reason: "The verified 128 BPM Heist release provides a credible step into the strategy's high point." },
          { trackId: "mock-039", reason: "Funky House at 128 BPM keeps the peak connected to the brief rather than switching to a harder vocabulary." },
          { trackId: "mock-040", reason: "At 130 BPM, this is the fastest funky option in the working selection and therefore the clearest peak candidate.", transitionNote: "Its placement is driven by tempo, genre and the intended arc—not a claim about how the room will react." },
        ], alternatives: ["mock-012", "mock-015", "mock-031"],
      },
      {
        id: "release", name: "Release", purpose: "Let the peak breathe while preserving a confident dancefloor.", energy: 3, suggestedMinutes: 20,
        tracks: [
          { trackId: "mock-030", reason: "The 130 BPM house selection can hold the peak briefly before the strategy starts reducing pace." },
          { trackId: "mock-035", reason: "Dropping to 128 BPM creates the first measured release without abandoning the house vocabulary.", transitionNote: "The small tempo reduction signals a turn toward recovery rather than an abrupt reset." },
          { trackId: "mock-029", reason: "At 127 BPM, it continues the controlled descent and leaves room for a more reflective closing." },
        ], alternatives: ["mock-034", "mock-036", "mock-042"],
      },
      {
        id: "closing", name: "Closing", purpose: "Resolve the afternoon warmly and leave an easy handover.", energy: 2, suggestedMinutes: 15,
        tracks: [
          { trackId: "mock-027", reason: "An instrumental disco remix at 120 BPM offers the most pronounced release from the peak section." },
          { trackId: "mock-038", reason: "The 122 BPM nu-disco choice keeps the closer connected to the event's stated musical direction." },
          { trackId: "mock-032", reason: "A 125 BPM disco option leaves an open, mixable handover rather than ending with another peak statement.", transitionNote: "This closer is selected for its tempo and genre function; the final decision remains with the DJ." },
        ], alternatives: ["mock-025", "mock-026", "mock-037"],
      },
    ],
  };
}
