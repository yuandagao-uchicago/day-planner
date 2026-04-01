"use client";

import Header from "@/components/Header";
import DateNav from "@/components/DateNav";
import Timeline from "@/components/Timeline";
import Sidebar from "@/components/Sidebar";
import { useHouse, useTasks, useDate } from "@/lib/hooks";

export default function Home() {
  const { house } = useHouse();
  const { date, goPrev, goNext, goToday } = useDate();
  const { tasks, add, toggle, remove } = useTasks(date);

  return (
    <div className="flex min-h-screen flex-col">
      <Header house={house} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 gap-8 px-6 py-8">
        <div className="flex-1 space-y-6">
          <DateNav
            date={date}
            house={house}
            onPrev={goPrev}
            onNext={goNext}
            onToday={goToday}
          />
          <div className="sword-divider" />
          <Timeline
            tasks={tasks}
            date={date}
            house={house}
            onAdd={add}
            onToggle={toggle}
            onDelete={remove}
          />
        </div>

        <Sidebar tasks={tasks} house={house} />
      </main>
    </div>
  );
}
