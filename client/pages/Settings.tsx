import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { languages } from "@/utils/data";
import { useEffect, useState } from "react";

export default function Settings() {
  const [language, setLanguage] = useState<string>(localStorage.getItem("swarai-language") || "Hindi");
  const [theme, setTheme] = useState<string>("dark");

  useEffect(() => { document.documentElement.classList.toggle("dark", theme === "dark"); }, [theme]);

  function save() {
    localStorage.setItem("swarai-language", language);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="glass">
        <CardHeader><CardTitle>Language</CardTitle></CardHeader>
        <CardContent className="max-w-sm">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger><SelectValue placeholder="Language" /></SelectTrigger>
            <SelectContent>
              {languages.map((l) => (<SelectItem key={l} value={l}>{l}</SelectItem>))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card className="glass">
        <CardHeader><CardTitle>Theme</CardTitle></CardHeader>
        <CardContent className="flex items-center gap-3">
          <Button variant={theme === "dark" ? "default" : "secondary"} onClick={() => setTheme("dark")}>Dark</Button>
          <Button variant={theme === "light" ? "default" : "secondary"} onClick={() => setTheme("light")}>Light</Button>
        </CardContent>
      </Card>

      <div>
        <Button onClick={save}>Save Settings</Button>
      </div>
    </div>
  );
}
