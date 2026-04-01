"use client";

import { useState } from "react";
import { Task, House, HOURS, formatHour, HOUSES } from "@/lib/types";
import TaskCard from "./TaskCard";
import AddTaskModal from "./AddTaskModal";

interface TimelineProps {
  tasks: Task[];
  date: string;
  house: House;
  onAdd: (task: Omit<Task, "id">) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function Timeline({ tasks, date, house, onAdd, onToggle, onDelete }: TimelineProps) {
  const [addingHour, setAddingHour] = useState<number | null>(null);
  const h = HOUSES[house];

  return (
    <div className="flex-1 space-y-1">
      {HOURS.map((hour) => {
        const hourTasks = tasks.filter((t) => t.hour === hour);
        const now = new Date();
        const isCurrentHour =
          date === now.toISOString().split("T")[0] && now.getHours() === hour;

        return (
          <div key={hour} className="group flex gap-4">
            {/* Time label */}
            <div className="w-16 shrink-0 pt-3 text-right">
              <span
                className={`text-xs font-medium ${
                  isCurrentHour ? "text-parchment" : "text-foreground/30"
                }`}
              >
                {formatHour(hour)}
              </span>
            </div>

            {/* Slot */}
            <div className="relative flex-1 border-l border-parchment/10 pb-2 pl-4">
              {/* Current hour indicator */}
              {isCurrentHour && (
                <div
                  className="absolute -left-[5px] top-4 h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: h.primary, boxShadow: `0 0 8px ${h.primary}` }}
                />
              )}

              {/* Tasks */}
              <div className="space-y-2 py-1">
                {hourTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    house={house}
                    onToggle={onToggle}
                    onDelete={onDelete}
                  />
                ))}

                {/* Add button */}
                <button
                  onClick={() => setAddingHour(hour)}
                  className="flex w-full items-center gap-2 rounded-lg border border-dashed border-parchment/10 px-4 py-2 text-xs text-foreground/20 opacity-0 transition-all hover:border-parchment/30 hover:text-foreground/40 group-hover:opacity-100"
                >
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Add task
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {addingHour !== null && (
        <AddTaskModal
          hour={addingHour}
          date={date}
          house={house}
          onAdd={onAdd}
          onClose={() => setAddingHour(null)}
        />
      )}
    </div>
  );
}
