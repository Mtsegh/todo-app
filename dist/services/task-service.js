import { TaskRepository } from "../data/task-repository.js";
export class TaskService {
    constructor(repository) {
        this.repository = repository;
        this.tasks = repository.load();
    }
    list() { return [...this.tasks]; }
    get(id) { return this.tasks.find((task) => task.id === id); }
    create(input) {
        const timestamp = new Date().toISOString();
        const task = Object.assign(Object.assign({ id: crypto.randomUUID() }, this.normaliseInput(input)), { status: "Pending", createdAt: timestamp, updatedAt: timestamp });
        this.tasks = [...this.tasks, task];
        this.persist();
        return task;
    }
    update(id, input) {
        const existingTask = this.get(id);
        if (!existingTask)
            return undefined;
        const task = Object.assign(Object.assign(Object.assign({}, existingTask), this.normaliseInput(input)), { updatedAt: new Date().toISOString() });
        this.tasks = this.tasks.map((item) => (item.id === id ? task : item));
        this.persist();
        return task;
    }
    toggleStatus(id) {
        const task = this.get(id);
        if (!task)
            return undefined;
        const nextStatus = task.status === "Completed" ? "Pending" : "Completed";
        const updated = Object.assign(Object.assign({}, task), { status: nextStatus, updatedAt: new Date().toISOString() });
        this.tasks = this.tasks.map((item) => (item.id === id ? updated : item));
        this.persist();
        return updated;
    }
    delete(id) {
        if (!this.get(id))
            return false;
        this.tasks = this.tasks.filter((task) => task.id !== id);
        this.persist();
        return true;
    }
    normaliseInput(input) {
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
    persist() { this.repository.save(this.tasks); }
}
