const STORAGE_KEY = "workspace-notes";
/** Browser-backed persistence for notes, kept separate from task storage. */
export class NoteRepository {
    load() {
        try {
            const rawNotes = localStorage.getItem(STORAGE_KEY);
            if (!rawNotes)
                return [];
            const parsed = JSON.parse(rawNotes);
            if (!Array.isArray(parsed))
                return [];
            const notes = [];
            parsed.forEach((item) => {
                const note = this.toNote(item);
                if (note)
                    notes.push(note);
            });
            return notes;
        }
        catch (_a) {
            return [];
        }
    }
    save(notes) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    }
    toNote(value) {
        if (!value || typeof value !== "object")
            return undefined;
        const record = value;
        if (typeof record.id !== "string")
            return undefined;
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
