import type { Task } from "../domain/task.js";
import { button, element } from "./element.js";

interface TaskDetailOptions {
  task: Task;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onToggleStatus: () => void;
}

export function renderTaskDetail({ task, onBack, onEdit, onDelete, onToggleStatus }: TaskDetailOptions): HTMLElement {
  const root = element("section", { className: "page page--detail task-page" });
  const status = element("span", { className: `status status--${task.status.toLowerCase()}`, text: task.status });
  const priority = element("span", { className: `priority priority--${task.priority.toLowerCase()}`, text: task.priority });
  const properties = element("dl", { className: "task-info task-page-properties" });
  addInfo(properties, "Status", status);
  addInfo(properties, "Priority", priority);
  addInfo(properties, "Due date", task.dueDate || "Not set");
  addInfo(properties, "Project", task.project || "Not set");
  addInfo(properties, "Tags", tags(task.tags));
  if (task.startDate || task.startTime) addInfo(properties, "Starts", formatSchedule(task.startDate, task.startTime));

  const remove = button("Delete task", "task-btn task-btn--danger");
  remove.addEventListener("click", onDelete);
  const edit = button("Edit task", "task-btn task-btn--secondary");
  edit.addEventListener("click", onEdit);
  const toggle = button(`Mark as ${task.status === "Completed" ? "Pending" : "Completed"}`, "task-btn task-btn--primary");
  toggle.addEventListener("click", onToggleStatus);
  const back = button("Back to tasks", "task-btn");
  back.addEventListener("click", onBack);

  root.append(
    element("div", { className: "task-page__header" }, element("span", { className: "eyebrow", text: "Task page" }), element("h1", { text: task.title })),
    properties,
    element("section", { className: "task-description" },
      element("h2", { text: "Notes" }),
      element("p", { text: task.description || "No notes yet. Edit this task to add more context." }),
    ),
    element("div", { className: "task-page__actions" }, remove, edit, toggle, back),
  );
  return root;
}

function addInfo(list: HTMLDListElement, label: string, value: string | HTMLElement): void {
  const content = typeof value === "string" ? element("span", { text: value }) : value;
  list.append(element("dt", { className: "task-label", text: label }), element("dd", { className: "task-value" }, content));
}

function tags(values: readonly string[]): HTMLElement {
  const container = element("span", { className: "tag-list" });
  if (values.length === 0) container.textContent = "Not set";
  else values.forEach((tag) => container.append(element("span", { className: "tag", text: tag })));
  return container;
}

function formatSchedule(date: string, time: string): string {
  return [date, time].filter(Boolean).join(" at ") || "Not set";
}
