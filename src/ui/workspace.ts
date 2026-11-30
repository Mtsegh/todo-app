import type { Note } from "../domain/note.js";
import { button, element } from "./element.js";

export type WorkspaceSection = "home" | "tasks" | "notes";

interface WorkspaceOptions {
  activeSection: WorkspaceSection;
  recentNotes: readonly Note[];
  onNavigate: (section: WorkspaceSection) => void;
  onCreateNote: () => void;
  onOpenNote: (id: string) => void;
}

export function renderWorkspace(content: HTMLElement, options: WorkspaceOptions): HTMLElement {
  const shell = element("div", { className: "workspace" });
  const sidebar = element("aside", { className: "workspace-sidebar", attributes: { "aria-label": "Workspace navigation" } });
  const identity = element("div", { className: "workspace-identity" },
    element("span", { className: "workspace-logo", text: "T" }),
    element("div", {}, element("strong", { text: "Taskspace" }), element("span", { text: "Personal workspace" })),
  );
  const navigation = element("nav", { className: "workspace-nav", attributes: { "aria-label": "Main navigation" } });
  navigation.append(
    sidebarLink("Home", "⌂", "home", options),
    sidebarLink("Tasks", "✓", "tasks", options),
    sidebarLink("Notes", "✦", "notes", options),
  );

  const pagesHeader = element("div", { className: "sidebar-section-header" }, element("span", { text: "Private pages" }));
  const newNote = button("+ New note", "sidebar-new-note");
  newNote.addEventListener("click", options.onCreateNote);
  const noteLinks = element("div", { className: "sidebar-note-list" });
  if (options.recentNotes.length === 0) {
    noteLinks.append(element("span", { className: "sidebar-empty", text: "No notes yet" }));
  } else {
    options.recentNotes.forEach((note) => {
      const noteButton = button(note.title || "Untitled", "sidebar-note");
      noteButton.addEventListener("click", () => options.onOpenNote(note.id));
      noteLinks.append(noteButton);
    });
  }

  sidebar.append(identity, navigation, element("div", { className: "workspace-pages" }, pagesHeader, newNote, noteLinks));
  shell.append(sidebar, element("main", { className: "workspace-content" }, content));
  return shell;
}

function sidebarLink(label: string, icon: string, section: WorkspaceSection, options: WorkspaceOptions): HTMLButtonElement {
  const className = options.activeSection === section ? "sidebar-link sidebar-link--active" : "sidebar-link";
  const link = button("", className);
  link.append(element("span", { className: "sidebar-link__icon", text: icon }), element("span", { text: label }));
  link.addEventListener("click", () => options.onNavigate(section));
  return link;
}
