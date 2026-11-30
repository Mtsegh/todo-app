import type { Task, TaskInput } from "../domain/task.js";
import { TaskRepository } from "../data/task-repository.js";

export class TaskService {
  private tasks: Task[];

  constructor(private readonly repository: TaskRepository) {
    this.tasks = repository.load();
  }

  list(): readonly Task[] { return [...this.tasks]; }
  get(id: string): Task | undefined { return this.tasks.find((task) => task.id === id); }

  create(input: TaskInput): Task {
    const timestamp = new Date().toISOString();
    const task: Task = { id: crypto.randomUUID(), ...this.normaliseInput(input), status: "Pending", createdAt: timestamp, updatedAt: timestamp };
    this.tasks = [...this.tasks, task];
    this.persist();
    return task;
  }

  update(id: string, input: TaskInput): Task | undefined {
    const existingTask = this.get(id);
    if (!existingTask) return undefined;
    const task: Task = { ...existingTask, ...this.normaliseInput(input), updatedAt: new Date().toISOString() };
    this.tasks = this.tasks.map((item) => (item.id === id ? task : item));
    this.persist();
    return task;
  }

  toggleStatus(id: string): Task | undefined {
    const task = this.get(id);
    if (!task) return undefined;
    const nextStatus: Task["status"] = task.status === "Completed" ? "Pending" : "Completed";
    const updated: Task = { ...task, status: nextStatus, updatedAt: new Date().toISOString() };
    this.tasks = this.tasks.map((item) => (item.id === id ? updated : item));
    this.persist();
    return updated;
  }

  delete(id: string): boolean {
    if (!this.get(id)) return false;
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.persist();
    return true;
  }

  private normaliseInput(input: TaskInput): TaskInput {
    return {
      title: input.title.trim(),
      description: input.description.trim(),
      priority: input.priority,
      tags: [...new Set(input.tags.map((tag) => tag.trim()).filter(Boolean))],
      project: input.project.trim(),
      dueDate: input.dueDate,
      startDate: input.startDate,
      startTime: input.startTime,
      endDate: input.dueDate,
      endTime: input.endTime,
    };
  }

  private persist(): void { this.repository.save(this.tasks); }
}
