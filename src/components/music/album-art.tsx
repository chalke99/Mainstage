import { Music2 } from "lucide-react";

const palettes = [
  ["#74472c", "#d09458"], ["#31525a", "#76a5a7"], ["#594262", "#a47aa3"], ["#4b5834", "#96a464"], ["#5c3c3c", "#b87368"], ["#354867", "#728db5"],
];

export function AlbumArt({ seed, size = "md" }: { seed: string; size?: "sm" | "md" | "lg" }) {
  const index = [...seed].reduce((sum, character) => sum + character.charCodeAt(0), 0) % palettes.length;
  const [background, accent] = palettes[index];
  const sizes = { sm: "size-10 rounded-lg", md: "size-12 rounded-xl", lg: "size-16 rounded-2xl" };
  return (
    <div className={`relative shrink-0 overflow-hidden ${sizes[size]}`} style={{ backgroundColor: background }} aria-hidden="true">
      <div className="absolute -right-3 -top-3 size-8 rotate-12 rounded-sm" style={{ backgroundColor: accent }} />
      <div className="absolute bottom-2 left-2 flex size-5 items-center justify-center rounded-full bg-black/25 text-white/80"><Music2 className="size-2.5" /></div>
    </div>
  );
}
