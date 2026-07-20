import type { LibraryTrack, MusicalKey, TrackRole } from "@/domain/models/preparation";

type VerifiedTrackRow = readonly [title: string, artist: string, bpm: number, key: MusicalKey, genre: string, label: string, sourceUrl: string];

/** Genuine Beatport track metadata captured and verified on 20 July 2026. */
const rows: VerifiedTrackRow[] = [
  ["Call Me (Original Mix)", "Dam Swindle", 128, "9A", "House", "Heist Recordings", "https://www.beatport.com/track/call-me/29344279"],
  ["5 to 9 (Original Mix)", "Dam Swindle, Surya Sen", 125, "5A", "Deep House", "Heist Recordings", "https://www.beatport.com/track/5-to-9/29344280"],
  ["I Like It (Original Mix)", "Dam Swindle", 126, "6A", "House", "Heist Recordings", "https://www.beatport.com/track/i-like-it/29344281"],
  ["A House Track (Original Mix)", "Dam Swindle", 95, "11A", "House", "Heist Recordings", "https://www.beatport.com/track/a-house-track/29344282"],
  ["5 to 9 (Pull Up Dub)", "Dam Swindle, Surya Sen", 125, "5A", "House", "Heist Recordings", "https://www.beatport.com/track/5-to-9/29344283"],
  ["Runaway (Reboot Rebeef Mix)", "Tuccillo, Reboot", 127, "11A", "House", "House of Tucci", "https://www.beatport.com/track/runaway/29432644"],
  ["Damn Right (Original Mix)", "TwoSlice", 129, "2A", "House", "PVCLB", "https://www.beatport.com/track/damn-right/29439209"],
  ["Freak Out (Original Mix)", "TwoSlice", 130, "8A", "House", "PVCLB", "https://www.beatport.com/track/freak-out/29439210"],
  ["In My Mind (Original Mix)", "TwoSlice", 130, "6A", "House", "PVCLB", "https://www.beatport.com/track/in-my-mind/29439212"],
  ["Turn It On (Original Mix)", "TwoSlice", 132, "12B", "House", "PVCLB", "https://www.beatport.com/track/turn-it-on/29439214"],
  ["Hey Everybody (Back In The Dance) (Extended Mix)", "Kolter", 132, "8A", "House", "Positiva", "https://www.beatport.com/track/hey-everybody-back-in-the-dance/29548422"],
  ["Siren Tiger (Original Mix)", "Fundido, Emma Dufaux", 128, "5A", "House", "Life And Death", "https://www.beatport.com/track/siren-tiger/29490477"],
  ["Melt (Original Mix)", "Fundido, Emma Dufaux", 133, "10B", "House", "Life And Death", "https://www.beatport.com/track/melt/29490478"],
  ["Melt (Retromigration Remix)", "Fundido, Retromigration", 127, "6A", "House", "Life And Death", "https://www.beatport.com/track/melt/29490479"],
  ["Siren Tiger (Papa Nugs Remix)", "Papa Nugs, Fundido", 128, "9A", "House", "Life And Death", "https://www.beatport.com/track/siren-tiger/29490480"],
  ["Airliner (Original Mix)", "Biesmans, Prom Night", 130, "4A", "House", "Prom Night Records", "https://www.beatport.com/track/airliner/29592010"],
  ["Superliner (Original Mix)", "Biesmans, Prom Night", 132, "7A", "House", "Prom Night Records", "https://www.beatport.com/track/superliner/29592011"],
  ["Limousine (Original Mix)", "Josh Caffe, Mamadou", 125, "1A", "Breakbeat", "dh2", "https://www.beatport.com/track/limousine/28738778"],
  ["Never Again (Original Mix)", "Josh Caffe", 135, "11B", "House", "dh2", "https://www.beatport.com/track/never-again/28738779"],
  ["Velvet Skin (Original Mix)", "Josh Caffe", 132, "12B", "House", "dh2", "https://www.beatport.com/track/velvet-skin/28738781"],
  ["Basic Instinct (Original Mix)", "Josh Caffe", 132, "8A", "House", "dh2", "https://www.beatport.com/track/basic-instinct/28738782"],
  ["Gold (Original Mix)", "Josh Caffe, Mamadou", 114, "2B", "Indie Dance", "dh2", "https://www.beatport.com/track/gold/28738784"],
  ["This Time (Extended Mix)", "Avision", 126, "3A", "House", "Ground Rule Records", "https://www.beatport.com/track/this-time/29173146"],
  ["Soul Makossa (Extended Mix)", "Mele", 127, "6A", "House", "Defected", "https://www.beatport.com/track/soul-makossa/29505979"],
  ["A Better Place (DJ Fudge Extended Remix)", "Seamus Haji, Kathy Brown, DJ Fudge", 124, "5A", "Nu Disco / Disco", "Big Love Music", "https://www.beatport.com/track/a-better-place/29314626"],
  ["Don't Want Anybody (Opolopo Remix)", "Michael Gray, Kelli Sae, Opolopo", 120, "7A", "Nu Disco / Disco", "Only Good Vibes Music", "https://www.beatport.com/track/dont-want-anybody/28404340"],
  ["Don't Want Anybody (Opolopo Instrumental Remix)", "Michael Gray, Kelli Sae, Opolopo", 120, "7A", "Nu Disco / Disco", "Only Good Vibes Music", "https://www.beatport.com/track/dont-want-anybody/28404341"],
  ["Que Queres (Original Mix)", "Alot, Carlota Urdiales", 124, "6A", "Nu Disco / Disco", "Toy Tonics", "https://www.beatport.com/track/que-queres/28524681"],
  ["SOS IGUAL A LOS DEMAS (Original Mix)", "Alot", 127, "11A", "House", "Toy Tonics", "https://www.beatport.com/track/sos-igual-a-los-demas/28524682"],
  ["Club (Original Mix)", "Alot", 130, "9A", "House", "Toy Tonics", "https://www.beatport.com/track/club/28524683"],
  ["Vida Nueva (Original Mix)", "Alot, Carlota Urdiales", 128, "3A", "House", "Toy Tonics", "https://www.beatport.com/track/vida-nueva/28524684"],
  ["Anoche (Original Mix)", "Alot", 125, "1A", "Nu Disco / Disco", "Toy Tonics", "https://www.beatport.com/track/anoche/28524685"],
  ["Que Queres (Extended Mix)", "Alot", 124, "6A", "Nu Disco / Disco", "Toy Tonics", "https://www.beatport.com/track/que-queres/28524686"],
  ["SOS IGUAL A LOS DEMAS (Extended Mix)", "Alot", 127, "11A", "House", "Toy Tonics", "https://www.beatport.com/track/sos-igual-a-los-demas/28524687"],
  ["Club (Extended Mix)", "Alot", 130, "9A", "House", "Toy Tonics", "https://www.beatport.com/track/club/28524688"],
  ["Vida Nueva (Extended Mix)", "Alot, Carlota Urdiales", 128, "3A", "House", "Toy Tonics", "https://www.beatport.com/track/vida-nueva/28524689"],
  ["Anoche (Extended Mix)", "Alot", 125, "1A", "Nu Disco / Disco", "Toy Tonics", "https://www.beatport.com/track/anoche/28524691"],
  ["Free Your Mind (Original Mix)", "Spooki, MaySay", 122, "9A", "Nu Disco / Disco", "theBasement Discos", "https://www.beatport.com/track/free-your-mind/29179828"],
  ["Makarefunk (Original Mix)", "Nari, Paolo nhe", 128, "1A", "Funky House", "Acetone", "https://www.beatport.com/track/makarefunk/29239893"],
  ["La Passion (Original Mix)", "Jessy Perez", 130, "4B", "Funky House", "PornoStar Records", "https://www.beatport.com/track/la-passion/29606396"],
  ["My Friend (Original Mix)", "Disco Gurls, The Soul Gang", 126, "10B", "Funky House", "Black Fridays", "https://www.beatport.com/track/my-friend/29278188"],
  ["Strange Disposition (Original Mix)", "Nari, Paolo nhe", 128, "5B", "Funky House", "Acetone", "https://www.beatport.com/track/strange-disposition/29240291"]
];

export const mockLibrary: LibraryTrack[] = rows.map((row, index) => ({
  id: `mock-${String(index + 1).padStart(3, "0")}`,
  title: row[0], artist: row[1], bpm: row[2], musicalKey: row[3], genre: row[4], label: row[5], sourceUrl: row[6],
  source: "Verified sample library", availability: "available", roles: rolesFor(index),
}));

export const mockTrackById = new Map(mockLibrary.map((track) => [track.id, track]));

function rolesFor(index: number): TrackRole[] {
  const id = index + 1;
  if ([4, 22, 26].includes(id)) return ["warm-up", "bridge"];
  if ([25, 28, 33].includes(id)) return ["bridge", "anchor"];
  if ([3, 24, 41].includes(id)) return ["anchor", "bridge"];
  if ([1, 39, 40].includes(id)) return ["peak", "anchor"];
  if ([29, 30, 35].includes(id)) return ["release", "recovery"];
  if ([27, 32, 38].includes(id)) return ["closer", "release"];
  return ["wildcard", "bridge"];
}
