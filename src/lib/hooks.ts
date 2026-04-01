"use client";

import { useState, useEffect, useCallback } from "react";
import { Task, House, todayISO } from "./types";
import * as store from "./store";

export function useTasks(date: string) {
  const [tasks, setTasks] = useState<Task[]>([]);

  const reload = useCallback(() => {
    setTasks(store.getTasks(date));
  }, [date]);

  useEffect(() => {
    reload();
  }, [reload]);

  const add = (task: Omit<Task, "id">) => {
    const full: Task = { ...task, id: crypto.randomUUID() };
    store.saveTask(full);
    reload();
  };

  const update = (task: Task) => {
    store.saveTask(task);
    reload();
  };

  const remove = (id: string) => {
    store.deleteTask(id);
    reload();
  };

  const toggle = (id: string) => {
    const t = tasks.find((t) => t.id === id);
    if (t) update({ ...t, completed: !t.completed });
  };

  return { tasks, add, update, remove, toggle, reload };
}

export function useHouse() {
  const [house, setHouseState] = useState<House>("stark");

  useEffect(() => {
    setHouseState(store.getHouse());
  }, []);

  const setHouse = (h: House) => {
    store.setHouse(h);
    setHouseState(h);
  };

  return { house, setHouse };
}

export function useDate() {
  const [date, setDate] = useState(todayISO());

  const goToday = () => setDate(todayISO());

  const goPrev = () => {
    const d = new Date(date);
    d.setDate(d.getDate() - 1);
    setDate(d.toISOString().split("T")[0]);
  };

  const goNext = () => {
    const d = new Date(date);
    d.setDate(d.getDate() + 1);
    setDate(d.toISOString().split("T")[0]);
  };

  return { date, setDate, goToday, goPrev, goNext };
}
