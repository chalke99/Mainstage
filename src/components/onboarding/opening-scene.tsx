import { MainstageMark } from "@/components/layout/mainstage-mark";
import { Button } from "@/components/ui/button";

export function OpeningScene({ onBegin }: { onBegin: () => void }) {
  return (
    <main className="opening-scene fixed inset-0 z-[100] flex min-h-screen flex-col overflow-hidden bg-[#0c0e13] text-[#f4f1ea]">
      <div className="opening-light" aria-hidden="true" />
      <div className="relative flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl text-center">
          <div className="opening-reveal flex justify-center"><MainstageMark hero /></div>
          <p className="opening-reveal opening-delay-1 mt-10 text-xs font-medium uppercase tracking-[0.28em] text-[#c18a51]">Mainstage</p>
          <h1 className="opening-reveal opening-delay-2 mt-5 text-4xl font-medium tracking-[-0.035em] sm:text-6xl">Every great set starts before the booth.</h1>
          <div className="opening-reveal opening-delay-3 mx-auto mt-7 max-w-xl space-y-3 text-sm leading-7 text-[#a9abb2] sm:text-base">
            <p>Mainstage helps DJs prepare performances with structured planning, real music discovery and explainable musical judgement.</p>
            <p>Every recommendation is grounded in evidence. Every decision remains yours.</p>
          </div>
          <div className="opening-reveal opening-delay-4 mt-10">
            <Button className="h-11 min-w-36 bg-[#f4f1ea] text-[#15171d] hover:bg-white" onClick={onBegin}>Begin</Button>
            <p className="mt-5 text-xs text-[#777a83]">Built during OpenAI Build Week with Codex.</p>
          </div>
        </div>
      </div>
      <footer className="relative flex items-end justify-between px-6 pb-6 text-[10px] uppercase tracking-[0.16em] text-[#5f626a] sm:px-8">
        <span>Preparation begins with intent</span>
        <span className="text-right">Version 0.2<br />OpenAI Build Week 2026</span>
      </footer>
    </main>
  );
}
