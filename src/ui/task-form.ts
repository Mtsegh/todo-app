import type { Task, TaskInput, TaskPriority } from "../domain/task.js";
import { button, element } from "./element.js";

interface TaskFormOptions {
  task?: Task;
  onSubmit: (input: TaskInput) => void;
  onCancel: () => void;
}

export function renderTaskForm({ task, onSubmit, onCancel }: TaskFormOptions): HTMLElement {
  const form = element("form", { id: "task-form", className: "page page--form task-page-form" });
  const title = textInput("title", task?.title ?? "", "Give this task a clear name");
  title.className = "task-title-input";
  title.required = true;
  const description = document.createElement("textarea");
  description.className = "task-description";
  description.name = "description";
  description.placeholder = "Add context, links, or the next step…";
  description.value = task?.description ?? "";

  const dueDate = dateInput("dueDate", task?.dueDate ?? task?.endDate ?? "");
  const properties = element("fieldset", { className: "task-properties" },
    element("legend", { text: "Properties" }),
    element("div", { className: "task-property-grid" },
      field("Priority", priorityInput(task?.priority ?? "Medium")),
      field("Project", textInput("project", task?.project ?? "", "e.g. Website redesign")),
      field("Tags", textInput("tags", task?.tags.join(", ") ?? "", "e.g. work, design")),
      field("Due date", dueDate),
    ),
  );
  const schedule = element("details", { className: "task-schedule" },
    element("summary", { text: "Optional schedule" }),
    element("div", { className: "task-property-grid" },
      field("Start date", dateInput("startDate", task?.startDate ?? "")),
      field("Start time", timeInput("startTime", task?.startTime ?? "")),
      field("Due time", timeInput("endTime", task?.endTime ?? "")),
    ),
  );
  form.append(
    element("div", { className: "form-heading" },
      element("span", { className: "eyebrow", text: task ? "Editing task page" : "New task page" }),
      element("h1", { text: task ? "Task details" : "Create a task" }),
    ),
    field("Task name", title),
    field("Description", description),
    properties,
    schedule,
  );

  const save = button("Save task", "task-btn task-btn--save");
  save.type = "submit";
  const cancel = button("Back", "task-btn");
  cancel.addEventListener("click", onCancel);
  form.append(element("div", { className: "form-actions" }, cancel, save));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const date = String(data.get("dueDate") ?? "");
    onSubmit({
      title: String(data.get("title") ?? ""),
      description: String(data.get("description") ?? ""),
      priority: String(data.get("priority") ?? "Medium") as TaskPriority,
      tags: String(data.get("tags") ?? "").split(","),
      project: String(data.get("project") ?? ""),
      dueDate: date,
      startDate: String(data.get("startDate") ?? ""),
      startTime: String(data.get("startTime") ?? ""),
      endDate: date,
      endTime: String(data.get("endTime") ?? ""),
    });
  });
  return form;
}

function field(label: string, input: HTMLElement): HTMLElement {
  return element("label", { className: "form-field" }, element("span", { text: label }), input);
}

function textInput(name: string, value: string, placeholder: string): HTMLInputElement {
  const input = document.createElement("input");
  input.name = name;
  input.value = value;
  input.placeholder = placeholder;
  return input;
}

function priorityInput(value: TaskPriority): HTMLSelectElement {
  const select = document.createElement("select");
  select.name = "priority";
  ["Low", "Medium", "High"].forEach((priority) => {
    const option = document.createElement("option");
    option.value = priority;
    option.textContent = priority;
    option.selected = priority === value;
    select.append(option);
  });
  return select;
}

function dateInput(name: string, value: string): HTMLInputElement {
  const input = document.createElement("input");
  input.name = name;
  input.type = "date";
  input.value = value;
  return input;
}

function timeInput(name: string, value: string): HTMLInputElement {
  const input = document.createElement("input");
  input.name = name;
  input.type = "time";
  input.value = value;
  return input;
}
