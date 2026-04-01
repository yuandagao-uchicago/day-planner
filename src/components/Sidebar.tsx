"use client";

import { Task, Category, CATEGORIES, House, HOUSES } from "@/lib/types";

interface SidebarProps {
  tasks: Task[];
  house: House;
}

export default function Sidebar({ tasks, house }: SidebarProps) {
  const h = HOUSES[house];
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;

  const byCat = (Object.keys(CATEGORIES) as Category[]).map((key) => {
    const cat = CATEGORIES[key];
    const count = tasks.filter((t) => t.category === key).length;
    const done = tasks.filter((t) => t.category === key && t.completed).length;
    return { key, ...cat, count, done };
  });

  return (
    <aside className="hidden w-64 shrink-0 space-y-6 lg:block">
      {/* Progress */}
      <div className="parchment-card rounded-xl p-4">
        <h3 className="mb-3 font-serif text-sm font-bold text-parchment">
          Quest Progress
        </h3>
        <div className="mb-2 h-2 overflow-hidden rounded-full bg-background">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: total > 0 ? `${(completed / total) * 100}%` : "0%",
              backgroundColor: h.primary,
            }}
          />
        </div>
        <p className="text-xs text-foreground/50">
          {completed} of {total} tasks conquered
        </p>
      </div>

      {/* Categories */}
      <div className="parchment-card rounded-xl p-4">
        <h3 className="mb-3 font-serif text-sm font-bold text-parchment">
          War Council
        </h3>
        <div className="space-y-2">
          {byCat.map((cat) => (
            <div key={cat.key} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm">{cat.icon}</span>
                <span className="text-xs text-foreground/60">{cat.label}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {cat.count > 0 && (
                  <span className="text-[10px] text-foreground/30">
                    {cat.done}/{cat.count}
                  </span>
                )}
                <span
                  className="flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold"
                  style={{
                    backgroundColor: cat.count > 0 ? `${h.primary}20` : "transparent",
                    color: cat.count > 0 ? h.primary : "rgba(255,255,255,0.15)",
                  }}
                >
                  {cat.count}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* House motto */}
      <div className="parchment-card rounded-xl p-4 text-center">
        <p className="font-serif text-xs italic text-parchment/60">
          &ldquo;{h.words}&rdquo;
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-widest text-foreground/30">
          {h.name}
        </p>
      </div>
    </aside>
  );
}
