import fs from "fs";
import path from "path";

export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  description: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt?: Date;
}

const FILE_PATH = path.join(process.cwd(), "tasks.json");

function ensureFile() {
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, JSON.stringify([], null, 2));
  }
}

export function readTasks(): Task[] {
  ensureFile();
  const data = fs.readFileSync(FILE_PATH, "utf-8");
  return JSON.parse(data);
}

export function writeTasks(tasks: Task[]) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2));
}
