import type { Note } from "../domain/note.js";
import { button, element } from "./element.js";

interface NoteListOptions {
  notes: readonly Note[];
  onCreate: () => void;
  onOpen: (id: string) => void;
}

export function renderNoteList({ notes, onCreate, onOpen }: NoteListOptions): HTMLElement {
  const root = element("section", { className: "page page--notes" });
  const create = button("New note", "nav-btn");
  create.addEventListener("click", onCreate);
  const header = element("div", { className: "page-heading" },
    element("div", {}, element("span", { className: "eyebrow", text: "Private pages" }), element("h1", { text: "Notes" })),
    create,
  );
  const list = element("div", { className: "note-list" });
  if (notes.length === 0) {
    const emptyButton = button("Create your first note", "task-btn task-btn--primary");
    emptyButton.addEventListener("click", onCreate);
    list.append(element("div", { className: "note-empty" },
      element("span", { className: "empty-state__icon", text: "✦" }),
      element("strong", { text: "A place for your thoughts" }),
      element("p", { text: "Capture ideas, meeting notes, and project context beside your tasks." }),
      emptyButton,
    ));
  } else {
    notes.forEach((note) => {
      const open = button("Open", "view");
      open.addEventListener("click", () => onOpen(note.id));
      const preview = note.body.replace(/\s+/g, " ").trim() || "Empty note";
      list.append(element("article", { className: "note-card" },
        element("div", { className: "note-card__copy" },
          element("h2", { text: note.title || "Untitled" }),
          element("p", { text: preview }),
          element("time", { text: `Edited ${formatDate(note.updatedAt)}` }),
        ),
        open,
      ));
    });
  }
  root.append(header, list);
  return root;
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "recently";
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(date);
}
