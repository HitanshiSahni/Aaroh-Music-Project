import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import { moodPersonal, moodProfessional, recommendFromMood } from "@/utils/data";

export default function MoodBoard() {
  const [pro, setPro] = useState<(typeof moodProfessional)[number]>("Focused");
  const [per, setPer] = useState<(typeof moodPersonal)[number]>("Neutral");
  const rec = useMemo(() => recommendFromMood(pro, per), [pro, per]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="glass">
        <CardHeader>
          <CardTitle>Professional Mood</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {moodProfessional.map((m) => (
            <MoodChip key={m} active={pro === m} label={m} onClick={() => setPro(m)} />
          ))}
        </CardContent>
      </Card>

      <Card className="glass">
        <CardHeader>
          <CardTitle>Personal Mood</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {moodPersonal.map((m) => (
            <MoodChip key={m} active={per === m} label={m} onClick={() => setPer(m)} />
          ))}
        </CardContent>
      </Card>

      <Card className="glass lg:col-span-2">
        <CardHeader>
          <CardTitle>Suggested Combination</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-sm">
            <div>Raaga: <span className="text-neon-cyan font-medium">{rec.raaga}</span></div>
            <div>Tempo: <span className="text-neon-gold font-medium">{rec.tempo}</span></div>
            <div>Frequency: <span className="text-neon-pink font-medium">{rec.freq} Hz</span></div>
          </div>
          <Button>Play This</Button>
        </CardContent>
      </Card>

      <AuraVisualizer pro={pro} per={per} />
    </div>
  );
}

function MoodChip({ label, active, onClick }: { label: string; active?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-xl text-sm border transition ${
        active ? "border-neon-cyan/50 bg-neon-cyan/10" : "border-border/50 hover:bg-accent/30"
      }`}
    >
      {label}
    </button>
  );
}

function AuraVisualizer({ pro, per }: { pro: string; per: string }) {
  const hue = per === "Happy" ? 160 : per === "Low" ? 260 : per === "Anxious" ? 320 : 190;
  return (
    <Card className="glass lg:col-span-2">
      <CardHeader>
        <CardTitle>Mood Visualizer</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-48 rounded-2xl overflow-hidden">
          <div className="absolute inset-0" style={{
            background: `radial-gradient(600px 200px at 30% 40%, hsl(${hue} 90% 60% / 0.18), transparent 60%),
                         radial-gradient(500px 220px at 70% 60%, hsl(${hue + 60} 90% 60% / 0.16), transparent 60%)`
          }} />
          <div className="relative h-full grid place-items-center">
            <div className="text-center space-y-1">
              <div className="text-3xl">{per === "Happy" ? "😊" : per === "Low" ? "😔" : per === "Anxious" ? "😟" : "🙂"}</div>
              <div className="text-sm text-muted-foreground">{pro} • {per}</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
