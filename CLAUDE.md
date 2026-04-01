# Day Planner - Game of Thrones Edition

## Overview
A Game of Thrones themed day planner built with Next.js and Tailwind CSS. Plan your day like you're ruling the Seven Kingdoms.

## Pages

### `/` — The Iron Throne (Dashboard)
The main day planner view. Shows today's date styled as a Westerosi decree, a timeline of hourly slots from 5 AM to 11 PM, and a sidebar with house-themed task categories. Users can add, edit, and delete tasks in time slots.

### `/houses` — The Small Council
Pick your house allegiance (Stark, Targaryen, Lannister, Baratheon, Greyjoy, Tyrell, Martell). Selection changes the app's accent color scheme and quote banners throughout.

## Data Model

All data is stored in `localStorage` — no backend needed.

```ts
interface Task {
  id: string;
  title: string;
  description?: string;
  hour: number;        // 5-23 (5 AM to 11 PM)
  category: Category;
  completed: boolean;
  date: string;        // ISO date string YYYY-MM-DD
}

type Category = "battle" | "feast" | "counsel" | "training" | "ravens" | "rest";

// Categories map to real-life equivalents:
// battle    → Work / High priority
// feast     → Meals / Social
// counsel   → Meetings
// training  → Exercise / Learning
// ravens    → Emails / Messages
// rest      → Breaks / Personal

type House = "stark" | "targaryen" | "lannister" | "baratheon" | "greyjoy" | "tyrell" | "martell";
```

## Style Guide

- **Dark, medieval aesthetic** — deep charcoal backgrounds (#1a1a2e, #16213e), aged parchment accents (#d4a574, #c9a96e)
- **Typography** — serif headings (Georgia / Cinzel from Google Fonts), clean sans-serif body text
- **Color accents per house:**
  - Stark: icy blue (#7ec8e3) + grey (#808080)
  - Targaryen: dragon red (#c0392b) + black (#1a1a1a)
  - Lannister: gold (#f1c40f) + crimson (#8b0000)
  - Baratheon: yellow (#f39c12) + black (#1a1a1a)
  - Greyjoy: dark teal (#1abc9c) + charcoal (#2c3e50)
  - Tyrell: green (#27ae60) + gold (#f1c40f)
  - Martell: orange (#e67e22) + red (#c0392b)
- **UI elements** — subtle sword/shield dividers via CSS borders, parchment-textured card backgrounds, glowing ember effects on hover
- **Category icons** — emoji-based: battle (crossed swords), feast (goblet), counsel (scroll), training (shield), ravens (raven), rest (moon)

## Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- localStorage for persistence
- No external UI libraries

## Commands
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — run ESLint
