import { TaskRepository } from "./data/task-repository.js";
import { NoteRepository } from "./data/note-repository.js";
import type { NoteInput } from "./domain/note.js";
import type { TaskInput } from "./domain/task.js";
import { NoteService } from "./services/note-service.js";
import { TaskService } from "./services/task-service.js";
import { renderHome } from "./ui/home.js";
import { renderNoteEditor } from "./ui/note-editor.js";
import { renderNoteList } from "./ui/note-list.js";
import { renderTaskDetail } from "./ui/task-detail.js";
import { renderTaskForm } from "./ui/task-form.js";
import { renderTaskList, type TaskView } from "./ui/task-list.js";
import { renderWorkspace, type WorkspaceSection } from "./ui/workspace.js";

type Route =
  | { name: "home" }
  | { name: "tasks"; view?: TaskView; calendarMonth?: string }
  | { name: "create" }
  | { name: "detail"; taskId: string }
  | { name: "edit"; taskId: string }
  | { name: "notes" }
  | { name: "note-create" }
  | { name: "note-edit"; noteId: string };

export class TodoApp {
  private readonly tasks = new TaskService(new TaskRepository());
  private readonly notes = new NoteService(new NoteRepository());

  constructor(private readonly root: HTMLElement) {}

  start(): void { this.navigate({ name: "home" }); }

  private navigate(route: Route): void {
    let view: HTMLElement;
    switch (route.name) {
      case "home":
        view = renderHome(() => this.navigate({ name: "tasks" }));
        break;
      case "tasks":
        view = renderTaskList({
          tasks: this.tasks.list(),
          activeView: route.view ?? "list",
          calendarMonth: route.calendarMonth ?? currentMonth(),
          onHome: () => this.navigate({ name: "home" }),
          onCreate: () => this.navigate({ name: "create" }),
          onView: (taskId) => this.navigate({ name: "detail", taskId }),
          onChangeView: (taskView) => this.navigate({ name: "tasks", view: taskView }),
          onChangeMonth: (calendarMonth) => this.navigate({ name: "tasks", view: "calendar", calendarMonth }),
        });
        break;
      case "create":
        view = renderTaskForm({ onCancel: () => this.navigate({ name: "tasks" }), onSubmit: (input) => this.createTask(input) });
        break;
      case "detail":
        view = this.taskDetail(route.taskId);
        break;
      case "edit":
        view = this.editTask(route.taskId);
        break;
      case "notes":
        view = renderNoteList({
          notes: this.notes.list(),
          onCreate: () => this.navigate({ name: "note-create" }),
          onOpen: (noteId) => this.navigate({ name: "note-edit", noteId }),
        });
        break;
      case "note-create":
        view = renderNoteEditor({
          onCancel: () => this.navigate({ name: "notes" }),
          onSave: (input) => this.createNote(input),
        });
        break;
      case "note-edit":
        view = this.editNote(route.noteId);
        break;
    }
    this.root.replaceChildren(renderWorkspace(view, {
      activeSection: this.activeSection(route),
      recentNotes: this.notes.list().slice(0, 6),
      onNavigate: (section) => this.navigate({ name: section }),
      onCreateNote: () => this.navigate({ name: "note-create" }),
      onOpenNote: (noteId) => this.navigate({ name: "note-edit", noteId }),
    }));
  }

  private createTask(input: TaskInput): void {
    if (!input.title.trim()) return;
    const task = this.tasks.create(input);
    this.navigate({ name: "detail", taskId: task.id });
  }

  private taskDetail(taskId: string): HTMLElement {
    const task = this.tasks.get(taskId);
    if (!task) return this.notFound();
    return renderTaskDetail({
      task,
      onBack: () => this.navigate({ name: "tasks" }),
      onEdit: () => this.navigate({ name: "edit", taskId }),
      onDelete: () => { this.tasks.delete(taskId); this.navigate({ name: "tasks" }); },
      onToggleStatus: () => { this.tasks.toggleStatus(taskId); this.navigate({ name: "detail", taskId }); },
    });
  }

  private editTask(taskId: string): HTMLElement {
    const task = this.tasks.get(taskId);
    if (!task) return this.notFound();
    return renderTaskForm({
      task,
      onCancel: () => this.navigate({ name: "detail", taskId }),
      onSubmit: (input) => { this.tasks.update(taskId, input); this.navigate({ name: "detail", taskId }); },
    });
  }

  private createNote(input: NoteInput): void {
    const note = this.notes.create(input);
    this.navigate({ name: "note-edit", noteId: note.id });
  }

  private editNote(noteId: string): HTMLElement {
    const note = this.notes.get(noteId);
    if (!note) return this.noteNotFound();
    return renderNoteEditor({
      note,
      onCancel: () => this.navigate({ name: "notes" }),
      onSave: (input) => {
        this.notes.update(noteId, input);
        this.navigate({ name: "note-edit", noteId });
      },
      onDelete: () => {
        this.notes.delete(noteId);
        this.navigate({ name: "notes" });
      },
    });
  }

  private activeSection(route: Route): WorkspaceSection {
    if (route.name === "notes" || route.name === "note-create" || route.name === "note-edit") return "notes";
    if (route.name === "tasks" || route.name === "create" || route.name === "detail" || route.name === "edit") return "tasks";
    return "home";
  }

  private notFound(): HTMLElement {
    const view = document.createElement("section");
    view.className = "page";
    const heading = document.createElement("h1");
    heading.textContent = "Task not found";
    const message = document.createElement("p");
    message.textContent = "The task may have been deleted.";
    const back = document.createElement("button");
    back.className = "nav-btn";
    back.type = "button";
    back.textContent = "Back to tasks";
    back.addEventListener("click", () => this.navigate({ name: "tasks" }));
    view.append(heading, message, back);
    return view;
  }

  private noteNotFound(): HTMLElement {
    const view = document.createElement("section");
    view.className = "page";
    const heading = document.createElement("h1");
    heading.textContent = "Note not found";
    const message = document.createElement("p");
    message.textContent = "This page may have been deleted.";
    const back = document.createElement("button");
    back.className = "nav-btn";
    back.type = "button";
    back.textContent = "Back to notes";
    back.addEventListener("click", () => this.navigate({ name: "notes" }));
    view.append(heading, message, back);
    return view;
  }
}

function currentMonth(): string {
  const date = new Date();
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}`;
}

function twoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}
