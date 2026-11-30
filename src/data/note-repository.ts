import type { Note } from "../domain/note.js";

const STORAGE_KEY = "workspace-notes";

/** Browser-backed persistence for notes, kept separate from task storage. */
export class NoteRepository {
  load(): Note[] {
    try {
      const rawNotes = localStorage.getItem(STORAGE_KEY);
      if (!rawNotes) return [];
      const parsed: unknown = JSON.parse(rawNotes);
      if (!Array.isArray(parsed)) return [];

      const notes: Note[] = [];
      parsed.forEach((item: unknown) => {
        const note = this.toNote(item);
        if (note) notes.push(note);
      });
      return notes;
    } catch {
      return [];
    }
  }

  save(notes: readonly Note[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }

  private toNote(value: unknown): Note | undefined {
    if (!value || typeof value !== "object") return undefined;
    const record = value as Record<string, unknown>;
    if (typeof record.id !== "string") return undefined;

    const now = new Date().toISOString();
    return {
      id: record.id,
      title: typeof record.title === "string" ? record.title : "Untitled",
      body: typeof record.body === "string" ? record.body : "",
      createdAt: typeof record.createdAt === "string" ? record.createdAt : now,
      updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : now,
    };
  }
}
