import { NoteRepository } from "../data/note-repository.js";
export class NoteService {
    constructor(repository) {
        this.repository = repository;
        this.notes = repository.load();
    }
    list() {
        return [...this.notes].sort((first, second) => second.updatedAt.localeCompare(first.updatedAt));
    }
    get(id) {
        return this.notes.find((note) => note.id === id);
    }
    create(input) {
        const timestamp = new Date().toISOString();
        const note = Object.assign(Object.assign({ id: crypto.randomUUID() }, this.normalise(input)), { createdAt: timestamp, updatedAt: timestamp });
        this.notes = [...this.notes, note];
        this.persist();
        return note;
    }
    update(id, input) {
        const existing = this.get(id);
        if (!existing)
            return undefined;
        const note = Object.assign(Object.assign(Object.assign({}, existing), this.normalise(input)), { updatedAt: new Date().toISOString() });
        this.notes = this.notes.map((item) => (item.id === id ? note : item));
        this.persist();
        return note;
    }
    delete(id) {
        if (!this.get(id))
            return false;
        this.notes = this.notes.filter((note) => note.id !== id);
        this.persist();
        return true;
    }
    normalise(input) {
        return { title: input.title.trim() || "Untitled", body: input.body.trim() };
    }
    persist() {
        this.repository.save(this.notes);
    }
}
