import { Task, House } from "./types";

const TASKS_KEY = "got-planner-tasks";
const HOUSE_KEY = "got-planner-house";

export function getTasks(date: string): Task[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(TASKS_KEY);
  if (!raw) return [];
  const all: Task[] = JSON.parse(raw);
  return all.filter((t) => t.date === date).sort((a, b) => a.hour - b.hour);
}

export function getAllTasks(): Task[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(TASKS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveTask(task: Task): void {
  const all = getAllTasks();
  const idx = all.findIndex((t) => t.id === task.id);
  if (idx >= 0) {
    all[idx] = task;
  } else {
    all.push(task);
  }
  localStorage.setItem(TASKS_KEY, JSON.stringify(all));
}

export function deleteTask(id: string): void {
  const all = getAllTasks().filter((t) => t.id !== id);
  localStorage.setItem(TASKS_KEY, JSON.stringify(all));
}

export function getHouse(): House {
  if (typeof window === "undefined") return "stark";
  return (localStorage.getItem(HOUSE_KEY) as House) || "stark";
}

export function setHouse(house: House): void {
  localStorage.setItem(HOUSE_KEY, house);
}
