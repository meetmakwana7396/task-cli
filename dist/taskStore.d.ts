export type TaskStatus = "todo" | "in-progress" | "done";
export interface Task {
    id: number;
    description: string;
    status: TaskStatus;
    createdAt: Date;
    updatedAt?: Date;
}
export declare function readTasks(): Task[];
export declare function writeTasks(tasks: Task[]): void;
//# sourceMappingURL=taskStore.d.ts.map