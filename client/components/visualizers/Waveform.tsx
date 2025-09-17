import { cn } from "@/lib/utils";

export default function Waveform({ active = true, className = "" }: { active?: boolean; className?: string }) {
  const bars = new Array(24).fill(0);
  return (
    <div className={cn("relative flex items-end gap-1 h-24 overflow-hidden", className)} aria-hidden>
      {bars.map((_, i) => (
        <div
          key={i}
          className={cn(
            "w-1 rounded-full bg-gradient-to-t from-neon-pink/30 via-neon-cyan/50 to-neon-gold/40 shadow-[0_0_20px_hsl(var(--neon-cyan)/0.45)]",
            active && "animate-wave",
          )}
          style={{
            height: `${Math.max(20, (i % 7) * 12 + 10)}%`,
            animationDelay: `${(i % 7) * 0.08}s`,
          }}
        />
      ))}
      <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 0 40px rgba(0,0,0,0.35)" }} />
    </div>
  );
}
