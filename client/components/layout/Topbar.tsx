import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mic2, Play, Pause, SkipForward, Heart, Volume2, Search } from "lucide-react";
import { useState } from "react";

export default function Topbar() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex items-center justify-between p-3 lg:p-4">
      <div className="flex items-center gap-2 lg:gap-3 w-full max-w-xl">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input className="bg-transparent border-border/50" placeholder="Search raagas, moods, frequencies..." />
        <Button variant="ghost" size="icon" aria-label="voice search">
          <Mic2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="hidden md:flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "pause" : "play"}>
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button variant="ghost" size="icon" aria-label="skip">
          <SkipForward className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="like">
          <Heart className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="volume">
          <Volume2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:block text-xs text-muted-foreground">Now playing</div>
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-neon-pink/40 to-neon-cyan/40 neon-ring" />
      </div>
    </div>
  );
}
