"use client";

import { useState } from "react";
import { Category, CATEGORIES, House, HOUSES, Task } from "@/lib/types";

interface AddTaskModalProps {
  hour: number;
  date: string;
  house: House;
  onAdd: (task: Omit<Task, "id">) => void;
  onClose: () => void;
}

export default function AddTaskModal({ hour, date, house, onAdd, onClose }: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("battle");
  const h = HOUSES[house];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), description: description.trim() || undefined, hour, category, completed: false, date });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="parchment-card mx-4 w-full max-w-md rounded-xl bg-background-secondary p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-4 font-serif text-lg font-bold text-parchment">
          New Decree
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-foreground/50">
              Title
            </label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Bend the knee..."
              className="w-full rounded-lg border border-parchment/20 bg-background px-3 py-2 text-sm text-foreground placeholder:text-foreground/30 focus:border-parchment/40 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-foreground/50">
              Description (optional)
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Details of your quest..."
              className="w-full rounded-lg border border-parchment/20 bg-background px-3 py-2 text-sm text-foreground placeholder:text-foreground/30 focus:border-parchment/40 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-foreground/50">
              Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(CATEGORIES) as Category[]).map((key) => {
                const cat = CATEGORIES[key];
                const selected = category === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCategory(key)}
                    className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors"
                    style={{
                      borderColor: selected ? h.primary : "rgba(212,165,116,0.15)",
                      backgroundColor: selected ? `${h.primary}15` : "transparent",
                      color: selected ? h.primary : "inherit",
                    }}
                  >
                    <span>{cat.icon}</span>
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-parchment/20 px-4 py-2 text-sm text-foreground/60 transition-colors hover:bg-parchment/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
              style={{ backgroundColor: h.primary, color: "#1a1a2e" }}
            >
              Add to Scroll
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
