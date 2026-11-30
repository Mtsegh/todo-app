import { button, element } from "./element.js";
export function renderTaskForm({ task, onSubmit, onCancel }) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
    const form = element("form", { id: "task-form", className: "page page--form task-page-form" });
    const title = textInput("title", (_a = task === null || task === void 0 ? void 0 : task.title) !== null && _a !== void 0 ? _a : "", "Give this task a clear name");
    title.className = "task-title-input";
    title.required = true;
    const description = document.createElement("textarea");
    description.className = "task-description";
    description.name = "description";
    description.placeholder = "Add context, links, or the next step…";
    description.value = (_b = task === null || task === void 0 ? void 0 : task.description) !== null && _b !== void 0 ? _b : "";
    const dueDate = dateInput("dueDate", (_d = (_c = task === null || task === void 0 ? void 0 : task.dueDate) !== null && _c !== void 0 ? _c : task === null || task === void 0 ? void 0 : task.endDate) !== null && _d !== void 0 ? _d : "");
    const properties = element("fieldset", { className: "task-properties" }, element("legend", { text: "Properties" }), element("div", { className: "task-property-grid" }, field("Priority", priorityInput((_e = task === null || task === void 0 ? void 0 : task.priority) !== null && _e !== void 0 ? _e : "Medium")), field("Project", textInput("project", (_f = task === null || task === void 0 ? void 0 : task.project) !== null && _f !== void 0 ? _f : "", "e.g. Website redesign")), field("Tags", textInput("tags", (_g = task === null || task === void 0 ? void 0 : task.tags.join(", ")) !== null && _g !== void 0 ? _g : "", "e.g. work, design")), field("Due date", dueDate)));
    const schedule = element("details", { className: "task-schedule" }, element("summary", { text: "Optional schedule" }), element("div", { className: "task-property-grid" }, field("Start date", dateInput("startDate", (_h = task === null || task === void 0 ? void 0 : task.startDate) !== null && _h !== void 0 ? _h : "")), field("Start time", timeInput("startTime", (_j = task === null || task === void 0 ? void 0 : task.startTime) !== null && _j !== void 0 ? _j : "")), field("Due time", timeInput("endTime", (_k = task === null || task === void 0 ? void 0 : task.endTime) !== null && _k !== void 0 ? _k : ""))));
    form.append(element("div", { className: "form-heading" }, element("span", { className: "eyebrow", text: task ? "Editing task page" : "New task page" }), element("h1", { text: task ? "Task details" : "Create a task" })), field("Task name", title), field("Description", description), properties, schedule);
    const save = button("Save task", "task-btn task-btn--save");
    save.type = "submit";
    const cancel = button("Back", "task-btn");
    cancel.addEventListener("click", onCancel);
    form.append(element("div", { className: "form-actions" }, cancel, save));
    form.addEventListener("submit", (event) => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        event.preventDefault();
        const data = new FormData(form);
        const date = String((_a = data.get("dueDate")) !== null && _a !== void 0 ? _a : "");
        onSubmit({
            title: String((_b = data.get("title")) !== null && _b !== void 0 ? _b : ""),
            description: String((_c = data.get("description")) !== null && _c !== void 0 ? _c : ""),
            priority: String((_d = data.get("priority")) !== null && _d !== void 0 ? _d : "Medium"),
            tags: String((_e = data.get("tags")) !== null && _e !== void 0 ? _e : "").split(","),
            project: String((_f = data.get("project")) !== null && _f !== void 0 ? _f : ""),
            dueDate: date,
            startDate: String((_g = data.get("startDate")) !== null && _g !== void 0 ? _g : ""),
            startTime: String((_h = data.get("startTime")) !== null && _h !== void 0 ? _h : ""),
            endDate: date,
            endTime: String((_j = data.get("endTime")) !== null && _j !== void 0 ? _j : ""),
        });
    });
    return form;
}
function field(label, input) {
    return element("label", { className: "form-field" }, element("span", { text: label }), input);
}
function textInput(name, value, placeholder) {
    const input = document.createElement("input");
    input.name = name;
    input.value = value;
    input.placeholder = placeholder;
    return input;
}
function priorityInput(value) {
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
function dateInput(name, value) {
    const input = document.createElement("input");
    input.name = name;
    input.type = "date";
    input.value = value;
    return input;
}
function timeInput(name, value) {
    const input = document.createElement("input");
    input.name = name;
    input.type = "time";
    input.value = value;
    return input;
}
