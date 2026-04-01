"use client";

import { Task, CATEGORIES, House, HOUSES } from "@/lib/types";

interface TaskCardProps {
  task: Task;
  house: House;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, house, onToggle, onDelete }: TaskCardProps) {
  const cat = CATEGORIES[task.category];
  const h = HOUSES[house];

  return (
    <div
      className={`parchment-card ember-glow group flex items-center gap-3 rounded-lg px-4 py-3 transition-all ${
        task.completed ? "opacity-50" : ""
      }`}
    >
      <button
        onClick={() => onToggle(task.id)}
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors"
        style={{
          borderColor: task.completed ? h.primary : "rgba(212,165,116,0.3)",
          backgroundColor: task.completed ? h.primary : "transparent",
        }}
      >
        {task.completed && (
          <svg className="h-3 w-3 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <span className="text-lg">{cat.icon}</span>

      <div className="min-w-0 flex-1">
        <p className={`text-sm font-medium ${task.completed ? "line-through text-foreground/50" : "text-foreground"}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="truncate text-xs text-foreground/40">{task.description}</p>
        )}
      </div>

      <span
        className="rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
        style={{ color: h.primary, backgroundColor: `${h.primary}15` }}
      >
        {cat.label}
      </span>

      <button
        onClick={() => onDelete(task.id)}
        className="ml-1 text-foreground/20 opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
