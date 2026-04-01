export type Category = "battle" | "feast" | "counsel" | "training" | "ravens" | "rest";

export type House = "stark" | "targaryen" | "lannister" | "baratheon" | "greyjoy" | "tyrell" | "martell";

export interface Task {
  id: string;
  title: string;
  description?: string;
  hour: number;
  category: Category;
  completed: boolean;
  date: string;
}

export const CATEGORIES: Record<Category, { label: string; icon: string; realLife: string }> = {
  battle:   { label: "Battle",   icon: "\u2694\uFE0F", realLife: "Work / High Priority" },
  feast:    { label: "Feast",    icon: "\uD83C\uDF77",  realLife: "Meals / Social" },
  counsel:  { label: "Counsel",  icon: "\uD83D\uDCDC",  realLife: "Meetings" },
  training: { label: "Training", icon: "\uD83D\uDEE1\uFE0F", realLife: "Exercise / Learning" },
  ravens:   { label: "Ravens",   icon: "\uD83E\uDD85",  realLife: "Emails / Messages" },
  rest:     { label: "Rest",     icon: "\uD83C\uDF19",  realLife: "Breaks / Personal" },
};

export const HOUSES: Record<House, { name: string; words: string; primary: string; secondary: string }> = {
  stark:      { name: "House Stark",      words: "Winter Is Coming",                        primary: "#7ec8e3", secondary: "#808080" },
  targaryen:  { name: "House Targaryen",  words: "Fire and Blood",                          primary: "#c0392b", secondary: "#1a1a1a" },
  lannister:  { name: "House Lannister",  words: "Hear Me Roar",                            primary: "#f1c40f", secondary: "#8b0000" },
  baratheon:  { name: "House Baratheon",  words: "Ours Is the Fury",                        primary: "#f39c12", secondary: "#1a1a1a" },
  greyjoy:    { name: "House Greyjoy",    words: "We Do Not Sow",                           primary: "#1abc9c", secondary: "#2c3e50" },
  tyrell:     { name: "House Tyrell",     words: "Growing Strong",                          primary: "#27ae60", secondary: "#f1c40f" },
  martell:    { name: "House Martell",    words: "Unbowed, Unbent, Unbroken",               primary: "#e67e22", secondary: "#c0392b" },
};

export const HOURS = Array.from({ length: 19 }, (_, i) => i + 5); // 5 AM to 11 PM

export function formatHour(hour: number): string {
  if (hour === 0 || hour === 12) return `12 ${hour === 0 ? "AM" : "PM"}`;
  return hour < 12 ? `${hour} AM` : `${hour - 12} PM`;
}

export function todayISO(): string {
  return new Date().toISOString().split("T")[0];
}
