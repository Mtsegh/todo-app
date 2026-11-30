const STORAGE_KEY = "tasks";
/** Keeps browser persistence isolated from the rest of the application. */
export class TaskRepository {
    load() {
        try {
            const rawTasks = localStorage.getItem(STORAGE_KEY);
            if (!rawTasks)
                return [];
            const parsed = JSON.parse(rawTasks);
            if (!Array.isArray(parsed))
                return [];
            const tasks = [];
            parsed.forEach((item) => {
                const task = this.toTask(item);
                if (task)
                    tasks.push(task);
            });
            return tasks;
        }
        catch (_a) {
            return [];
        }
    }
    save(tasks) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
    toTask(value) {
        var _a, _b, _c, _d, _e, _f;
        if (!value || typeof value !== "object")
            return undefined;
        const record = value;
        const title = typeof record.task === "string" ? record.task : typeof record.title === "string" ? record.title : undefined;
        if (!title || record.id === undefined || record.id === null)
            return undefined;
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
            dueDate: this.stringValue((_b = (_a = record.dueDate) !== null && _a !== void 0 ? _a : record.endDate) !== null && _b !== void 0 ? _b : record.end_date),
            startDate: this.stringValue((_c = record.startDate) !== null && _c !== void 0 ? _c : record.start_date),
            startTime: this.stringValue((_d = record.startTime) !== null && _d !== void 0 ? _d : record.start_time),
            endDate: this.stringValue((_e = record.endDate) !== null && _e !== void 0 ? _e : record.end_date),
            endTime: this.stringValue((_f = record.endTime) !== null && _f !== void 0 ? _f : record.end_time),
            createdAt: this.stringValue(record.createdAt) || now,
            updatedAt: this.stringValue(record.updatedAt) || now,
        };
    }
    stringValue(value) {
        return typeof value === "string" ? value : "";
    }
    priorityValue(value) {
        return value === "High" || value === "Low" || value === "Medium" ? value : "Medium";
    }
    tagsValue(value) {
        if (!Array.isArray(value))
            return [];
        return value.filter((tag) => typeof tag === "string").map((tag) => tag.trim()).filter(Boolean);
    }
}
