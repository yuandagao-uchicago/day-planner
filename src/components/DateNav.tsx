"use client";

import { House, HOUSES } from "@/lib/types";

interface DateNavProps {
  date: string;
  house: House;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function DateNav({ date, house, onPrev, onNext, onToday }: DateNavProps) {
  const h = HOUSES[house];
  const d = new Date(date + "T12:00:00");
  const isToday = date === new Date().toISOString().split("T")[0];

  const dayName = d.toLocaleDateString("en-US", { weekday: "long" });
  const monthDay = d.toLocaleDateString("en-US", { month: "long", day: "numeric" });
  const year = d.getFullYear();

  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="font-serif text-2xl font-bold text-parchment">
          {dayName}
        </h2>
        <p className="text-sm text-foreground/40">
          {monthDay}, {year} — Year of the Realm
        </p>
      </div>

      <div className="flex items-center gap-2">
        {!isToday && (
          <button
            onClick={onToday}
            className="rounded-lg border border-parchment/20 px-3 py-1.5 text-xs text-parchment/60 transition-colors hover:bg-parchment/10"
          >
            Today
          </button>
        )}
        <button
          onClick={onPrev}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-parchment/20 text-foreground/40 transition-colors hover:bg-parchment/10"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={onNext}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-parchment/20 text-foreground/40 transition-colors hover:bg-parchment/10"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
