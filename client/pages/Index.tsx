import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gauge, Music2, Smile, Waves } from "lucide-react";
import Ticker from "@/components/Ticker";
import PraharTimeline from "@/components/PraharTimeline";
import { currentPrahar, raagaByPrahar } from "@/utils/data";
import { useMemo } from "react";

export default function Index() {
  const prahar = useMemo(() => currentPrahar(), []);
  const rec = raagaByPrahar[prahar];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KPI title="Active Users" value="1,248" icon={<Gauge className="h-4 w-4" />} />
        <KPI title="Current Raaga" value={rec} icon={<Music2 className="h-4 w-4" />} />
        <KPI title="Mood State" value="Focused" icon={<Smile className="h-4 w-4" />} />
        <KPI title="Frequency" value="528 Hz" icon={<Waves className="h-4 w-4" />} />
      </div>

      <Ticker text={`${prahar} Prahar → Recommended Raaga: ${rec} (Tempo: +10%)`} />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Prahar Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <PraharTimeline />
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-lg">Frequency Tuner</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <FreqItem hz={432} desc="Grounding, calm focus" />
            <FreqItem hz={528} desc="Heart, transformation" active />
            <FreqItem hz={852} desc="Awakening, clarity" />
            <div className="pt-2">
              <Button className="w-full" variant="secondary">Retune Songs (dummy)</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Break & Focus Mode</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm text-muted-foreground">Post-lunch slump detected</div>
              <div className="text-base mt-1">Play Raaga <span className="text-neon-cyan">Yaman</span> at <span className="text-neon-gold">Fast</span>, <span className="text-neon-pink">528 Hz</span></div>
            </div>
            <div className="flex gap-3">
              <Button>Start Focus Session</Button>
              <Button variant="outline">Relax Session</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            <a href="/mood" className="w-full"><Button className="w-full" variant="secondary">Open Mood Board</Button></a>
            <a href="/player" className="w-full"><Button className="w-full" variant="secondary">Open Raaga Player</Button></a>
            <a href="/analytics" className="w-full"><Button className="w-full" variant="secondary">View Analytics</Button></a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function KPI({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return (
    <Card className="glass">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{title}</div>
            <div className="text-2xl font-semibold mt-1">{value}</div>
          </div>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-neon-pink/20 to-neon-cyan/20 flex items-center justify-center neon-ring">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function FreqItem({ hz, desc, active }: { hz: number; desc: string; active?: boolean }) {
  return (
    <div className={`flex items-center justify-between p-3 rounded-xl border ${active ? "border-neon-cyan/50 bg-neon-cyan/5" : "border-border/50"}`}>
      <div>
        <div className="font-medium">{hz} Hz</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <div className={`h-2 w-8 rounded-full ${active ? "bg-neon-cyan" : "bg-muted"}`} />
    </div>
  );
}
