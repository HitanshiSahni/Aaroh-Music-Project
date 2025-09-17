export type Tempo = "Slow" | "Medium" | "Fast";
export type Frequency = 432 | 528 | 639 | 852;
export type Language = "Hindi" | "English" | "Regional";

export const tempos: Tempo[] = ["Slow", "Medium", "Fast"];
export const freqs: Frequency[] = [432, 528, 639, 852];
export const languages: Language[] = ["Hindi", "English", "Regional"];

export const moodProfessional = ["Tired", "Focused", "Stressed", "Energetic"] as const;
export const moodPersonal = ["Happy", "Neutral", "Low", "Anxious"] as const;

export const raagaByPrahar: Record<string, string> = {
  "Brahma Muhurta": "Bhairav",
  Sunrise: "Ahir Bhairav",
  Forenoon: "Bilawal",
  Noon: "Sarang",
  Afternoon: "Bhairav",
  Evening: "Yaman",
  Night: "Kafi",
  Midnight: "Darbari Kanada",
};

export function currentPrahar(): keyof typeof raagaByPrahar {
  const hour = new Date().getHours();
  const keys = Object.keys(raagaByPrahar) as (keyof typeof raagaByPrahar)[];
  return keys[Math.floor((hour % 24) / 3)];
}

export function recommendFromMood(pro: string, per: string) {
  if (pro === "Focused") return { raaga: "Yaman", tempo: "Medium" as Tempo, freq: 528 as Frequency };
  if (pro === "Tired") return { raaga: "Bhairav", tempo: "Fast" as Tempo, freq: 528 as Frequency };
  if (pro === "Stressed") return { raaga: "Kafi", tempo: "Slow" as Tempo, freq: 432 as Frequency };
  if (per === "Happy") return { raaga: "Bilawal", tempo: "Fast" as Tempo, freq: 639 as Frequency };
  if (per === "Low") return { raaga: "Darbari Kanada", tempo: "Slow" as Tempo, freq: 432 as Frequency };
  if (per === "Anxious") return { raaga: "Ahir Bhairav", tempo: "Slow" as Tempo, freq: 528 as Frequency };
  return { raaga: "Sarang", tempo: "Medium" as Tempo, freq: 528 as Frequency };
}

export const mostPlayedByTime = [
  { time: "Morning", count: 32 },
  { time: "Afternoon", count: 48 },
  { time: "Evening", count: 54 },
  { time: "Night", count: 28 },
];

export const energyVsTempo = [
  { t: "9am", energy: 45, tempo: 70 },
  { t: "12pm", energy: 52, tempo: 80 },
  { t: "3pm", energy: 40, tempo: 88 },
  { t: "6pm", energy: 60, tempo: 92 },
  { t: "9pm", energy: 50, tempo: 76 },
];

export const moodDistribution = [
  { name: "Happy", value: 35 },
  { name: "Neutral", value: 40 },
  { name: "Low", value: 15 },
  { name: "Anxious", value: 10 },
];
