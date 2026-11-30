import { NoteRepository } from "../data/note-repository.js";
import type { Note, NoteInput } from "../domain/note.js";

export class NoteService {
  private notes: Note[];

  constructor(private readonly repository: NoteRepository) {
    this.notes = repository.load();
  }

  list(): readonly Note[] {
    return [...this.notes].sort((first, second) => second.updatedAt.localeCompare(first.updatedAt));
  }

  get(id: string): Note | undefined {
    return this.notes.find((note) => note.id === id);
  }

  create(input: NoteInput): Note {
    const timestamp = new Date().toISOString();
    const note: Note = { id: crypto.randomUUID(), ...this.normalise(input), createdAt: timestamp, updatedAt: timestamp };
    this.notes = [...this.notes, note];
    this.persist();
    return note;
  }

  update(id: string, input: NoteInput): Note | undefined {
    const existing = this.get(id);
    if (!existing) return undefined;
    const note: Note = { ...existing, ...this.normalise(input), updatedAt: new Date().toISOString() };
    this.notes = this.notes.map((item) => (item.id === id ? note : item));
    this.persist();
    return note;
  }

  delete(id: string): boolean {
    if (!this.get(id)) return false;
    this.notes = this.notes.filter((note) => note.id !== id);
    this.persist();
    return true;
  }

  private normalise(input: NoteInput): NoteInput {
    return { title: input.title.trim() || "Untitled", body: input.body.trim() };
  }

  private persist(): void {
    this.repository.save(this.notes);
  }
}
