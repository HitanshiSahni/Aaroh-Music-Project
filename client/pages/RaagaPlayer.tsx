import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import Waveform from "@/components/visualizers/Waveform";
import { freqs, languages, tempos, Frequency, Language, Tempo } from "@/utils/data";
import { Heart, Pause, Play, SkipForward } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function RaagaPlayer() {
  const [language, setLanguage] = useState<Language>("Hindi");
  const [tempo, setTempo] = useState<Tempo>("Medium");
  const [frequency, setFrequency] = useState<Frequency>(528);
  const [playing, setPlaying] = useState(true);
  const [liked, setLiked] = useState(false);
  const [playlists, setPlaylists] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("swarai-playlists");
    if (saved) setPlaylists(JSON.parse(saved));
  }, []);

  const combo = useMemo(() => ({ language, tempo, frequency, raaga: "Yaman" }), [language, tempo, frequency]);

  function savePlaylist() {
    const updated = [...playlists, combo];
    setPlaylists(updated);
    localStorage.setItem("swarai-playlists", JSON.stringify(updated));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Card className="glass">
        <CardHeader>
          <CardTitle>Raaga Player</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Select value={language} onValueChange={(v) => setLanguage(v as Language)}>
              <SelectTrigger><SelectValue placeholder="Language" /></SelectTrigger>
              <SelectContent>
                {languages.map((l) => (<SelectItem key={l} value={l}>{l}</SelectItem>))}
              </SelectContent>
            </Select>
            <Select value={tempo} onValueChange={(v) => setTempo(v as Tempo)}>
              <SelectTrigger><SelectValue placeholder="Tempo" /></SelectTrigger>
              <SelectContent>
                {tempos.map((t) => (<SelectItem key={t} value={t}>{t}</SelectItem>))}
              </SelectContent>
            </Select>
            <Select value={String(frequency)} onValueChange={(v) => setFrequency(Number(v) as Frequency)}>
              <SelectTrigger><SelectValue placeholder="Frequency" /></SelectTrigger>
              <SelectContent>
                {freqs.map((f) => (<SelectItem key={f} value={String(f)}>{f} Hz</SelectItem>))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid sm:grid-cols-[200px_1fr] gap-6 items-center">
            <div className="relative rounded-2xl overflow-hidden neon-ring">
              <div className="aspect-square bg-gradient-to-br from-neon-pink/20 via-neon-cyan/20 to-neon-gold/20" />
              <div className="absolute inset-0 p-3 flex items-end">
                <Waveform active={playing} className="w-full" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground">Now Playing</div>
              <div className="text-2xl font-semibold">{combo.raaga} • {frequency} Hz • {tempo}</div>
              <div className="flex items-center gap-2 pt-2">
                <Button size="icon" variant="secondary" onClick={() => setPlaying((p) => !p)}>
                  {playing ? <Pause /> : <Play />}
                </Button>
                <Button size="icon" variant="secondary"><SkipForward /></Button>
                <Button size="icon" variant={liked ? "default" : "secondary"} onClick={() => setLiked((l) => !l)}>
                  <Heart className={liked ? "fill-current" : undefined} />
                </Button>
                <Button onClick={savePlaylist}>Save to Playlists</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="glass">
        <CardHeader>
          <CardTitle>Saved Playlists</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {playlists.length === 0 && <div className="text-sm text-muted-foreground">No playlists saved yet</div>}
          {playlists.map((p, i) => (
            <div key={i} className="p-3 rounded-xl border border-border/50 flex items-center justify-between">
              <div className="text-sm">{p.raaga} • {p.frequency} Hz • {p.tempo} • {p.language}</div>
              <Button size="sm" variant="ghost" onClick={() => { setPlaylists(playlists.filter((_, idx) => idx !== i)); localStorage.setItem("swarai-playlists", JSON.stringify(playlists.filter((_, idx) => idx !== i))); }}>Remove</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
