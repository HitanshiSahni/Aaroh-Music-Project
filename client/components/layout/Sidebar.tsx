import { NavLink } from "react-router-dom";
import { Gauge, HeartPulse, Music3, BarChart3, Settings } from "lucide-react";

const nav = [
  { to: "/", label: "Dashboard", icon: Gauge },
  { to: "/mood", label: "Mood Board", icon: HeartPulse },
  { to: "/player", label: "Raaga Player", icon: Music3 },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <div className="h-full flex flex-col">
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-neon-pink/30 to-neon-cyan/30 neon-ring" />
          <div>
            <div className="text-lg font-semibold tracking-tight">SwarAI</div>
            <div className="text-xs text-muted-foreground">Music Productivity</div>
          </div>
        </div>
      </div>
      <nav className="px-3 space-y-1">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                "flex items-center gap-3 px-3 py-2 rounded-xl transition",
                "hover:bg-accent/40",
                isActive ? "bg-accent/50 text-neon-cyan" : "text-foreground/80",
              ].join(" ")
            }
            end
          >
            <item.icon className="h-4 w-4" />
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto p-4 text-xs text-muted-foreground/80">
        Calm • Focus • Flow
      </div>
    </div>
  );
}
