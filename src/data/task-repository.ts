import type { Task, TaskPriority } from "../domain/task.js";

const STORAGE_KEY = "tasks";

/** Keeps browser persistence isolated from the rest of the application. */
export class TaskRepository {
  load(): Task[] {
    try {
      const rawTasks = localStorage.getItem(STORAGE_KEY);
      if (!rawTasks) return [];
      const parsed: unknown = JSON.parse(rawTasks);
      if (!Array.isArray(parsed)) return [];
      const tasks: Task[] = [];
      parsed.forEach((item: unknown) => {
        const task = this.toTask(item);
        if (task) tasks.push(task);
      });
      return tasks;
    } catch {
      return [];
    }
  }

  save(tasks: readonly Task[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  private toTask(value: unknown): Task | undefined {
    if (!value || typeof value !== "object") return undefined;
    const record = value as Record<string, unknown>;
    const title = typeof record.task === "string" ? record.task : typeof record.title === "string" ? record.title : undefined;
    if (!title || record.id === undefined || record.id === null) return undefined;

    const now = new Date().toISOString();
    return {
      // Older versions used numeric ids and snake_case schedule fields.
      id: String(record.id),
      title,
      status: record.status === "Completed" ? "Completed" : "Pending",
      description: this.stringValue(record.description),
      priority: this.priorityValue(record.priority),
      tags: this.tagsValue(record.tags),
      project: this.stringValue(record.project),
      dueDate: this.stringValue(record.dueDate ?? record.endDate ?? record.end_date),
      startDate: this.stringValue(record.startDate ?? record.start_date),
      startTime: this.stringValue(record.startTime ?? record.start_time),
      endDate: this.stringValue(record.endDate ?? record.end_date),
      endTime: this.stringValue(record.endTime ?? record.end_time),
      createdAt: this.stringValue(record.createdAt) || now,
      updatedAt: this.stringValue(record.updatedAt) || now,
    };
  }

  private stringValue(value: unknown): string {
    return typeof value === "string" ? value : "";
  }

  private priorityValue(value: unknown): TaskPriority {
    return value === "High" || value === "Low" || value === "Medium" ? value : "Medium";
  }

  private tagsValue(value: unknown): string[] {
    if (!Array.isArray(value)) return [];
    return value.filter((tag): tag is string => typeof tag === "string").map((tag) => tag.trim()).filter(Boolean);
  }
}
