import { button, element } from "./element.js";
export function renderNoteEditor({ note, onSave, onCancel, onDelete }) {
    var _a, _b;
    const form = element("form", { className: "page note-editor" });
    const title = document.createElement("input");
    title.className = "note-title";
    title.name = "title";
    title.placeholder = "Untitled";
    title.value = (_a = note === null || note === void 0 ? void 0 : note.title) !== null && _a !== void 0 ? _a : "";
    title.setAttribute("aria-label", "Note title");
    const body = document.createElement("textarea");
    body.className = "note-body";
    body.name = "body";
    body.placeholder = "Start writing…";
    body.value = (_b = note === null || note === void 0 ? void 0 : note.body) !== null && _b !== void 0 ? _b : "";
    body.setAttribute("aria-label", "Note content");
    const cancel = button("Back", "task-btn");
    cancel.addEventListener("click", onCancel);
    const save = button("Save note", "task-btn task-btn--primary");
    save.type = "submit";
    const toolbar = element("div", { className: "note-editor__toolbar" }, cancel, save);
    if (onDelete) {
        const remove = button("Delete", "task-btn task-btn--danger");
        remove.addEventListener("click", onDelete);
        toolbar.prepend(remove);
    }
    form.append(element("span", { className: "eyebrow", text: note ? "Editing page" : "New page" }), title, body, toolbar);
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        onSave({ title: title.value, body: body.value });
    });
    return form;
}
