export function MainstageMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3" aria-label="Mainstage">
      <div className="flex size-9 items-end justify-center gap-0.5 rounded-xl bg-primary p-2 text-primary-foreground">
        {[40, 75, 100, 65, 35].map((height, index) => (
          <span key={index} className="w-0.5 rounded-full bg-current" style={{ height: `${height}%` }} />
        ))}
      </div>
      {!compact && <span className="text-sm font-semibold tracking-[0.18em]">MAINSTAGE</span>}
    </div>
  );
}
