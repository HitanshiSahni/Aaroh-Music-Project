import { useMemo } from "react";

const PRAHARS = [
  { key: "Brahma Muhurta", color: "hsl(var(--neon-gold))" },
  { key: "Sunrise", color: "hsl(var(--neon-cyan))" },
  { key: "Forenoon", color: "hsl(var(--neon-pink))" },
  { key: "Noon", color: "hsl(var(--neon-cyan))" },
  { key: "Afternoon", color: "hsl(var(--neon-gold))" },
  { key: "Evening", color: "hsl(var(--neon-pink))" },
  { key: "Night", color: "hsl(var(--neon-cyan))" },
  { key: "Midnight", color: "hsl(var(--neon-gold))" },
];

function getCurrentPraharIndex() {
  const hour = new Date().getHours();
  return Math.floor((hour % 24) / 3);
}

export default function PraharTimeline() {
  const active = useMemo(() => getCurrentPraharIndex(), []);
  const radius = 60;
  const stroke = 16;
  const circumference = 2 * Math.PI * radius;
  const arc = circumference / PRAHARS.length;

  return (
    <div className="flex items-center gap-6">
      <svg width={180} height={180} viewBox="0 0 180 180" className="drop-shadow-[0_0_20px_hsl(var(--neon-cyan)/0.2)]">
        <g transform="translate(90,90)">
          {PRAHARS.map((p, i) => {
            const start = i * arc;
            return (
              <circle
                key={p.key}
                r={radius}
                fill="transparent"
                stroke={p.color}
                strokeOpacity={i === active ? 1 : 0.25}
                strokeWidth={stroke}
                strokeDasharray={`${arc - 4} ${circumference}`}
                strokeDashoffset={-start}
                style={{ filter: i === active ? "drop-shadow(0 0 12px hsl(var(--neon-cyan)/0.5))" : undefined }}
              />
            );
          })}
          <circle r={radius - stroke / 1.3} fill="rgba(255,255,255,0.02)" stroke={`hsl(var(--border))`} />
        </g>
      </svg>
      <div className="space-y-2 text-sm">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Prahar Timeline</div>
        {PRAHARS.map((p, i) => (
          <div key={p.key} className={`flex items-center gap-2 ${i === active ? "text-neon-cyan" : "text-muted-foreground"}`}>
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: p.color }} />
            <span>{p.key}</span>
            {i === active && <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/30">Now</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
