import type { DiscoveryQuery, DiscoveryResult, DiscoverySource, DiscoveryTrack } from "@/domain/models/discovery";

export type BeatportReleaseRecord = Omit<DiscoveryTrack, "id" | "sourceName" | "retrievedAt">;

/** Live-source boundary. The developer refresh process supplies the public Beatport records. */
export class BeatportDiscoverySource implements DiscoverySource {
  readonly id = "beatport";
  readonly name = "Beatport";

  constructor(private readonly loadRecent: (query: DiscoveryQuery) => Promise<BeatportReleaseRecord[]>) {}

  async fetchRecent(query: DiscoveryQuery): Promise<DiscoveryResult> {
    const retrievedAt = new Date().toISOString();
    const records = await this.loadRecent(query);
    const tracks = records.map((record) => ({
      ...record,
      id: beatportId(record.sourceUrl),
      sourceName: this.name,
      retrievedAt,
    }));

    return { tracks, freshness: "current", retrievedAt };
  }
}

function beatportId(sourceUrl: string) {
  const releaseId = sourceUrl.match(/\/release\/[^/]+\/(\d+)/)?.[1];
  if (!releaseId) throw new Error(`Invalid Beatport release URL: ${sourceUrl}`);
  return `beatport-release-${releaseId}`;
}
